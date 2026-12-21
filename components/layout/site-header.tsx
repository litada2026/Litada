"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import logo from "@/app/public/logo-mark.png";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/data/site-data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-sm [padding-top:env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <Image src={logo} alt="" priority className="h-8 w-8" />
          <span className="whitespace-nowrap text-[1.0625rem]">
            <span className="font-bold tracking-[0.04em]">LITADA</span>{" "}
            <span className="text-muted">Consulting</span>
          </span>
        </a>

        <nav aria-label="Chính" className="hidden items-center gap-7 text-[0.9375rem] font-medium text-muted lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="underline-offset-[6px] transition-colors hover:text-ink hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button asChild size="sm" className="hidden lg:inline-flex">
          <a href="#contact">Liên hệ tư vấn</a>
        </Button>

        <button
          type="button"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-wash lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t border-rule lg:hidden"
          >
            <nav aria-label="Chính" className="flex flex-col px-5 py-3 sm:px-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-rule/60 py-3 font-medium"
                >
                  {link.label}
                </a>
              ))}
              <Button asChild className="mt-4 mb-2">
                <a href="#contact" onClick={() => setOpen(false)}>
                  Liên hệ tư vấn
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
