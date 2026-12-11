import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";

export const metadata: Metadata = {
  title: "Designs",
  description:
    "Explore the principles and capabilities behind how 64Labs designs and builds digital products.",
};

const principles = [
  {
    number: "01",
    title: "Start with the problem",
    description:
      "Good product design begins with understanding the people and needs behind the idea.",
  },
  {
    number: "02",
    title: "Make complexity feel clear",
    description:
      "Thoughtful interfaces help people move through software with less friction and more confidence.",
  },
  {
    number: "03",
    title: "Build for what comes next",
    description:
      "Design and engineering work together, so products can grow without losing their focus.",
  },
];

export default function DesignsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Designs & explorations"
        title="A clear point of view, built into every detail."
        description="Our design approach connects product thinking with engineering. These principles show how we turn complex ideas into useful, considered software—not a list of invented client case studies."
      />

      <section className="bg-[var(--color-sage)] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="max-w-md">
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-terracotta)]">
              Our principles
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl">
              Useful first. Beautiful with purpose.
            </h2>
            <p className="mt-5 leading-7 text-[var(--color-muted)]">
              Design is more than a finish. It shapes what a product does, how
              it feels, and how easily it can evolve.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex bg-[var(--color-terracotta)] px-5 py-3 font-bold text-white transition hover:bg-[var(--color-ink)]"
            >
              Talk through an idea
            </Link>
          </div>

          <div className="grid gap-4">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="grid gap-4 border border-[var(--color-ink)]/10 bg-[var(--color-ivory)] p-6 sm:grid-cols-[4rem_1fr] sm:p-8"
              >
                <span className="font-mono text-sm font-bold text-[var(--color-terracotta)]">
                  {principle.number}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[var(--color-ink)]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 leading-7 text-[var(--color-muted)]">
                    {principle.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
