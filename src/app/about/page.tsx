import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about 64Labs, an AI-native product company building products and partnering with teams.",
};

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        eyebrow="About 64Labs"
        title="We believe thoughtful software can become something bigger."
        description="Some ideas become products. Some products become businesses. 64Labs is here to build both—and to partner with teams along the way."
      />

      <section className="bg-[var(--color-sage)] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-terracotta)]">
              Why we&apos;re here
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl">
              Product thinking and engineering, together.
            </h2>
          </div>
          <div className="space-y-5 leading-7 text-[var(--color-muted)]">
            <p>
              We&apos;re an AI-native product company. We create products
              designed to solve real problems and work alongside teams from
              early ideas through production.
            </p>
            <p>
              Our focus is practical: clear decisions, clean engineering, and
              long-term partnerships that help good products keep improving.
            </p>
            <Link
              href="/products"
              className="inline-flex font-bold text-[var(--color-ink)] underline decoration-[var(--color-terracotta)] decoration-2 underline-offset-4 hover:text-[var(--color-terracotta)]"
            >
              See how we work
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
