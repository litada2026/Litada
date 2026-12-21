"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import logo from "@/app/public/logo-mark.png";
import { Button } from "@/components/ui/button";
import { contactLink, navLinks } from "@/data/site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-sm pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image src={logo} alt="" priority className="h-8 w-8" />
          <span className="whitespace-nowrap text-[1.0625rem]">
            <span className="font-bold tracking-[0.04em]">LITADA</span>{" "}
            <span className="text-muted">Consulting</span>
          </span>
        </Link>

        <nav aria-label="Chính" className="hidden h-full items-stretch gap-8 text-[0.9375rem] font-medium lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  // The active tab is marked by a cobalt rule sitting on the header's bottom border.
                  "-mb-px flex items-center border-b-2 transition-colors",
                  active
                    ? "border-cobalt text-ink"
                    : "border-transparent text-muted hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Button asChild size="sm" className="hidden lg:inline-flex">
          <Link href={contactLink.href}>Liên hệ tư vấn</Link>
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
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "border-b border-rule/60 py-3 font-medium",
                      active && "text-cobalt",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Button asChild className="mb-2 mt-4">
                <Link href={contactLink.href} onClick={() => setOpen(false)}>
                  Liên hệ tư vấn
                </Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
