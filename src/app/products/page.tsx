import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";

export const metadata: Metadata = {
  title: "Products",
  description:
    "See how 64Labs builds AI-first products and partners with teams from MVP to production.",
};

const capabilities = [
  {
    number: "01",
    title: "Product development",
    description:
      "Shape an idea into a useful product, with considered decisions from the first version onward.",
  },
  {
    number: "02",
    title: "AI-first software",
    description:
      "Build intelligent product experiences around real needs—not technology for its own sake.",
  },
  {
    number: "03",
    title: "Engineering partnerships",
    description:
      "Work alongside an experienced team to move from MVP to production with confidence.",
  },
];

export default function ProductsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Products & partnerships"
        title="Build the right thing. Then build it well."
        description="We create AI-first products and help founders and businesses bring digital products from an early idea into production."
      />

      <section className="bg-[var(--color-sage)] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl md:mb-16">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-terracotta)]">
              What we bring
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl">
              One thoughtful team, from idea to iteration.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {capabilities.map((capability) => (
              <article
                key={capability.number}
                className="flex min-h-64 flex-col border border-[var(--color-ink)]/10 bg-[var(--color-ivory)] p-7 md:p-8"
              >
                <span className="mb-10 font-mono text-sm font-bold text-[var(--color-terracotta)]">
                  {capability.number}
                </span>
                <h3 className="mb-3 text-xl font-bold text-[var(--color-ink)]">
                  {capability.title}
                </h3>
                <p className="leading-7 text-[var(--color-muted)]">
                  {capability.description}
                </p>
              </article>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-10 inline-flex bg-[var(--color-terracotta)] px-5 py-3 font-bold text-white transition hover:bg-[var(--color-ink)]"
          >
            Discuss a project
          </Link>
        </div>
      </section>
    </main>
  );
}
