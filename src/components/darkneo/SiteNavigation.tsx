"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/services", label: "Services" },
  { href: "/solutions", label: "Solutions" },
  { href: "/industries", label: "Industries" },
  { href: "/products", label: "Products" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Insights" },
  { href: "/about", label: "Company" },
];

export default function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-40 w-full border-b-2 border-[var(--color-ink)]/20 bg-[var(--color-sky)]">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-4 py-4 md:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-1 select-none">
          <Image
            src="/64.png"
            alt="64"
            width={500}
            height={499}
            className="h-8 w-auto object-contain md:h-11"
          />
          <span className="relative top-px font-sans text-xl font-bold tracking-tight text-[var(--color-ink)] md:text-3xl">
            Labs
          </span>
        </Link>

        <div className="hidden items-center gap-4 xl:flex 2xl:gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-amber)]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="neo-shadow-ink hidden shrink-0 items-center justify-center border-2 border-[var(--color-ink)] bg-[var(--color-amber)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-ink)] transition-transform hover:-translate-y-0.5 sm:inline-flex"
        >
          Get in touch
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="inline-flex items-center justify-center p-2 text-[var(--color-ink)] xl:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="absolute left-0 top-full flex w-full flex-col gap-1 border-b-2 border-[var(--color-ink)]/20 bg-[var(--color-sky)] p-4 shadow-lg xl:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[var(--color-ink)]/10 px-3 py-3 font-semibold text-[var(--color-ink)]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 border-2 border-[var(--color-ink)] bg-[var(--color-amber)] px-3 py-3 text-center font-mono text-sm font-bold uppercase tracking-widest text-[var(--color-ink)]"
          >
            Get in touch
          </Link>
        </nav>
      )}
    </header>
  );
}
