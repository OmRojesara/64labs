import Link from "next/link";
import SiteFrame from "@/components/darkneo/SiteFrame";

export type MarketingCard = {
  title: string;
  description: string;
  href?: string;
  label?: string;
};

type MarketingPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  cards?: MarketingCard[];
  note?: string;
  callout?: {
    title: string;
    description: string;
    href?: string;
    action?: string;
  };
};

export default function MarketingPage({
  eyebrow,
  title,
  intro,
  cards = [],
  note,
  callout,
}: MarketingPageProps) {
  return (
    <SiteFrame>
      <section className="w-full border-b-2 border-[var(--color-ink)]/20 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <p className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-amber)]">
            {eyebrow}
          </p>
          <h1 className="max-w-4xl font-sans text-4xl font-black tracking-tight text-[var(--color-ink)] md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--color-ink)]/80 md:text-xl">
            {intro}
          </p>
        </div>
      </section>

      {cards.length > 0 && (
        <section className="w-full px-4 py-16 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const content = (
                <>
                  {card.label && (
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-amber)]">
                      {card.label}
                    </span>
                  )}
                  <h2 className="font-sans text-xl font-bold text-[var(--color-ink)] md:text-2xl">
                    {card.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--color-ink)]/80 md:text-base">
                    {card.description}
                  </p>
                  {card.href && (
                    <span className="mt-auto pt-3 font-mono text-xs font-bold uppercase tracking-widest text-[var(--color-ink)]">
                      Explore <span aria-hidden="true">→</span>
                    </span>
                  )}
                </>
              );

              const classes =
                "flex min-h-52 flex-col gap-4 border-2 border-[var(--color-ink)]/20 bg-[var(--color-lavender)]/70 p-6 neo-shadow transition-transform";

              return card.href ? (
                <Link key={card.title} href={card.href} className={`${classes} hover:-translate-y-1`}>
                  {content}
                </Link>
              ) : (
                <article key={card.title} className={classes}>
                  {content}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {note && (
        <section className="w-full px-4 pb-16 md:pb-24">
          <div className="mx-auto max-w-[1200px] border-l-4 border-[var(--color-amber)] bg-[var(--color-lavender)]/50 p-6 md:p-8">
            <p className="max-w-4xl leading-relaxed text-[var(--color-ink)]/80">{note}</p>
          </div>
        </section>
      )}

      {callout && (
        <section className="w-full border-y-2 border-[var(--color-ink)]/20 bg-[var(--color-lavender)]/60 px-4 py-16 text-center md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-mono text-2xl font-bold text-[var(--color-ink)] md:text-4xl">
              {callout.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-[var(--color-ink)]/80">
              {callout.description}
            </p>
            {callout.href && (
              <Link
                href={callout.href}
                className="neo-shadow-ink mt-8 inline-flex items-center justify-center border-2 border-[var(--color-ink)] bg-[var(--color-amber)] px-7 py-3 font-mono text-sm font-bold uppercase tracking-widest text-[var(--color-ink)] transition-transform hover:-translate-y-1"
              >
                {callout.action ?? "Get in touch"}
              </Link>
            )}
          </div>
        </section>
      )}
    </SiteFrame>
  );
}
