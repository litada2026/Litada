import Image from "next/image";
import Link from "next/link";

import logo from "@/app/public/logo-mark.png";
import { contact, contactLink, navLinks } from "@/data/site-data";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src={logo} alt="" className="h-8 w-8" />
          <span className="text-white">
            <span className="font-bold tracking-[0.04em]">LITADA</span>{" "}
            <span className="text-white/60">Consulting</span>
          </span>
        </Link>

        <nav aria-label="Chân trang" className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
          {[...navLinks, contactLink].map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-[0.9375rem] leading-relaxed">
          <a href={`mailto:${contact.email}`} className="block text-white hover:underline">
            {contact.email}
          </a>
          <p>{contact.location}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-sm text-white/50 sm:px-8">
          © {new Date().getFullYear()} LITADA Consulting
        </p>
      </div>
    </footer>
  );
}
