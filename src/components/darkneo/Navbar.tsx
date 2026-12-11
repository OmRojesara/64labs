"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { href: "/designs", label: "Designs" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-ink)]/10 bg-[var(--color-ivory)]/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="64Labs home"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Image
            src="/64.png"
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
            priority
          />
          <span className="text-xl font-bold tracking-tight text-[var(--color-ink)]">
            Labs
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-semibold transition-colors hover:text-[var(--color-terracotta)] ${
                  isActive
                    ? "text-[var(--color-terracotta)]"
                    : "text-[var(--color-ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="neo-shadow-terracotta border border-[var(--color-terracotta)] bg-[var(--color-terracotta)] px-5 py-2.5 text-sm font-bold text-white transition"
          >
            Let&apos;s talk
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center p-2 text-[var(--color-ink)] md:hidden"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--color-ink)]/10 bg-[var(--color-ivory)] px-5 py-5 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-3 py-3 text-sm font-semibold ${
                    isActive
                      ? "bg-[var(--color-sage)] text-[var(--color-ink)]"
                      : "text-[var(--color-ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-2 bg-[var(--color-terracotta)] px-4 py-3 text-center text-sm font-bold text-white"
            >
              Let&apos;s talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
