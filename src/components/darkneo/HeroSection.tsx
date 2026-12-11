import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="dot-grid relative isolate overflow-hidden bg-[var(--color-ivory)] px-6 py-24 md:py-36">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-20 -z-10 h-80 w-80 rounded-full bg-[var(--color-sage)]/70 blur-3xl md:h-[32rem] md:w-[32rem]"
      />
      <div className="mx-auto max-w-6xl">
        <div className="max-w-4xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-ink)]/15 bg-[var(--color-ivory)] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-muted)]">
            Independent product company
          </p>
          <h1 className="hero-title mb-7 text-5xl font-bold leading-[1.04] md:text-7xl lg:text-8xl">
            Products we believe in.
            <span className="mt-2 block text-[var(--color-terracotta)]">
              Software we&apos;re proud to build.
            </span>
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-[var(--color-muted)] md:text-xl">
            Some ideas become products. Some products become businesses.
            We&apos;re building both—with thoughtful engineering and
            long-term partnerships.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 bg-[var(--color-terracotta)] px-6 py-3.5 font-bold text-white transition hover:bg-[var(--color-ink)]"
            >
              What we build <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/designs"
              className="inline-flex items-center justify-center gap-2 border border-[var(--color-ink)]/20 bg-[var(--color-ivory)] px-6 py-3.5 font-bold text-[var(--color-ink)] transition hover:border-[var(--color-ink)]"
            >
              Explore our approach <ArrowDownRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="mt-16 border-t border-[var(--color-ink)]/15 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted)] md:mt-24">
          Ideas <span className="px-2 text-[var(--color-terracotta)]">/</span>
          Products <span className="px-2 text-[var(--color-terracotta)]">/</span>
          Partnerships
        </div>
      </div>
    </section>
  );
}
