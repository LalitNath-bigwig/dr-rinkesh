"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { contact, telHref } from "@/lib/site";

const links = [
  { href: "#conditions", label: "Conditions" },
  { href: "#procedures", label: "Procedures" },
  { href: "#transplant", label: "Liver transplant" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQs" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        scrolled ? "bg-paper/90 backdrop-blur border-b border-ink/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <a href="#top" className="leading-tight">
          <span className="block whitespace-nowrap font-display text-[1.05rem] font-semibold">
            Dr. Rinkesh Bansal
          </span>
          <span className="hidden text-xs text-ink-soft sm:block">Gastroenterology &amp; Liver, Fortis Gurugram</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full bg-white/70 p-1 ring-1 ring-ink/5">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="block rounded-full px-4 py-2 text-sm text-ink-soft transition-colors hover:bg-mist hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref}
            className="hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-ink hover:bg-mist md:flex"
          >
            <Phone className="size-4" aria-hidden />
            {contact.phoneDisplay}
          </a>
          <a
            href="#book"
            className="press hidden rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white hover:bg-pine-deep sm:block"
          >
            Book a consultation
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full ring-1 ring-ink/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink/5 bg-paper lg:hidden">
          <ul className="mx-auto max-w-7xl px-5 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-ink/5 py-3.5 font-display text-lg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
