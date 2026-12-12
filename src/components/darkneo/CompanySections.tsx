import Link from "next/link";
import { serviceGroups } from "@/data/company";

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-amber)]">
        {eyebrow}
      </p>
      <h2 className="font-mono text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-4xl">
        {title}
      </h2>
      <p className="mt-4 leading-relaxed text-[var(--color-ink)]/75">{description}</p>
    </div>
  );
}

export default function CompanySections() {
  return (
    <>
      <section className="w-full px-4 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle
            eyebrow="Services"
            title="From first version to what comes next."
            description="Practical product and engineering support for teams building, improving, or evolving software."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {serviceGroups.map((group) => (
              <article
                id={group.slug}
                key={group.slug}
                className="border-2 border-[var(--color-ink)]/20 bg-[var(--color-lavender)]/70 p-6 neo-shadow md:p-8"
              >
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-amber)]">
                  {group.title}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-[var(--color-ink)]">{group.headline}</h3>
                <p className="mt-3 leading-relaxed text-[var(--color-ink)]/75">{group.summary}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {group.services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-sm font-semibold text-[var(--color-ink)] underline decoration-[var(--color-amber)] decoration-2 underline-offset-4 hover:text-[var(--color-amber)]"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/services"
                  className="mt-6 inline-flex font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-ink)]"
                >
                  Browse services <span className="ml-2" aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full border-y-2 border-[var(--color-ink)]/20 bg-[var(--color-lavender)]/45 px-4 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle
            eyebrow="Selected work"
            title="Useful software is measured by what it helps people do."
            description="We are preparing public project stories. We will only publish client names, quotes, and outcomes when we have permission and verified details."
          />
          <div className="flex flex-col items-start gap-5 border-2 border-[var(--color-ink)]/20 bg-[var(--color-sky)] p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-ink)]/75">
              No case studies are published here yet. In the meantime, learn about the kinds of product work we can help with.
            </p>
            <Link href="/work" className="shrink-0 font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-ink)] underline decoration-[var(--color-amber)] decoration-2 underline-offset-4">
              About our work <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full px-4 py-20 md:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-2">
          <article className="border-2 border-[var(--color-ink)]/20 bg-[var(--color-lavender)]/70 p-7 neo-shadow">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-amber)]">Products</p>
            <h2 className="mt-3 text-2xl font-bold text-[var(--color-ink)]">Built around real product ideas.</h2>
            <p className="mt-3 leading-relaxed text-[var(--color-ink)]/75">
              We have not published a public in-house product catalogue yet. Visit the products page for the product work we are shaping and the principles behind it.
            </p>
            <Link href="/products" className="mt-6 inline-flex font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-ink)] underline decoration-[var(--color-amber)] decoration-2 underline-offset-4">
              Explore products <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </article>
          <article className="border-2 border-[var(--color-ink)]/20 bg-[var(--color-lavender)]/70 p-7 neo-shadow">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-amber)]">Insights</p>
            <h2 className="mt-3 text-2xl font-bold text-[var(--color-ink)]">Notes from the work of building.</h2>
            <p className="mt-3 leading-relaxed text-[var(--color-ink)]/75">
              The knowledge hub is being prepared. We will publish original perspectives as they are ready, rather than fill it with placeholder articles.
            </p>
            <Link href="/blog" className="mt-6 inline-flex font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-ink)] underline decoration-[var(--color-amber)] decoration-2 underline-offset-4">
              Visit insights <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </article>
        </div>
      </section>

      <section className="w-full border-y-2 border-[var(--color-ink)]/20 bg-[var(--color-lavender)]/45 px-4 py-20 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <SectionTitle
            eyebrow="Client feedback"
            title="Trust should come from real work, not made-up quotes."
            description="We do not have approved testimonials, client logos, or certification details to publish yet. This space will feature verified feedback when it is available."
          />
          <Link href="/testimonials" className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-ink)] underline decoration-[var(--color-amber)] decoration-2 underline-offset-4">
            Read about our feedback policy <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
