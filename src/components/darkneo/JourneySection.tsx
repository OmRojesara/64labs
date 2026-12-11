export default function JourneySection() {
  const steps = [
    {
      number: "1",
      title: "Build Products",
      desc: "We create AI-first products designed to solve real problems.",
    },
    {
      number: "2",
      title: "Partner With Teams",
      desc: "From MVP to production, we help founders and businesses build with confidence.",
    },
    {
      number: "3",
      title: "Grow Together",
      desc: "Long-term partnerships. Clean engineering. Products that keep evolving.",
    }
  ];

  return (
    <section className="bg-[var(--color-ivory)] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl md:mb-16">
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-terracotta)]">
            How we work
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-ink)] md:text-5xl">
            From first sketch to what&apos;s next.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="neo-shadow flex min-h-64 flex-col border border-[var(--color-ink)]/10 bg-[var(--color-sage)] p-7 md:p-8"
            >
              <span className="mb-12 font-mono text-sm font-bold text-[var(--color-terracotta)]">
                {step.number.padStart(2, "0")}
              </span>
              <h3 className="mb-3 text-xl font-bold text-[var(--color-ink)]">
                {step.title}
              </h3>
              <p className="text-sm leading-6 text-[var(--color-muted)]">
                {step.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
