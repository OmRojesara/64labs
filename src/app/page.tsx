import HeroSection from "@/components/darkneo/HeroSection";
import JourneySection from "@/components/darkneo/JourneySection";
import Link from "next/link";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <JourneySection />
      <section className="bg-[var(--color-sage)] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-terracotta)]">
                What we do
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-5xl">
                Thoughtful ideas, made real.
              </h2>
            </div>
            <Link
              href="/products"
              className="w-fit font-semibold text-[var(--color-ink)] underline decoration-[var(--color-terracotta)] decoration-2 underline-offset-4 hover:text-[var(--color-terracotta)]"
            >
              Explore our capabilities
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Build products",
                description:
                  "Create AI-first software that solves meaningful, real-world problems.",
                href: "/products",
                link: "See what we build",
              },
              {
                number: "02",
                title: "Partner with teams",
                description:
                  "Bring product thinking and engineering experience to your next step.",
                href: "/about",
                link: "Meet 64Labs",
              },
              {
                number: "03",
                title: "Grow together",
                description:
                  "Build long-term partnerships around products that keep evolving.",
                href: "/designs",
                link: "Explore our approach",
              },
            ].map((item) => (
              <article
                key={item.number}
                className="flex min-h-64 flex-col border border-[var(--color-ink)]/15 bg-[var(--color-ivory)] p-7 md:p-8"
              >
                <span className="mb-10 font-mono text-sm text-[var(--color-terracotta)]">
                  {item.number}
                </span>
                <h3 className="mb-3 text-xl font-bold text-[var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="mb-7 text-sm leading-6 text-[var(--color-muted)]">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-auto w-fit text-sm font-bold text-[var(--color-ink)] underline decoration-[var(--color-terracotta)] decoration-2 underline-offset-4"
                >
                  {item.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
