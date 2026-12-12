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
    <section id="how-we-build" className="w-full bg-[var(--color-lavender)]/45 border-b-2 border-[var(--color-ink)]/20 py-24 px-4 flex flex-col items-center">
      
      <div className="text-center mb-16">
        <h2 className="font-mono text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-ink)] mb-4">
          How We Build
        </h2>
      </div>

      <div className="w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {steps.map((step, idx) => (
          <div 
            key={idx}
            className="bg-[var(--color-lavender)] border-2 border-[var(--color-ink)]/20 rounded-none p-8 flex flex-col gap-4 neo-shadow hover:neo-shadow-hover cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 border-2 border-[var(--color-ink)] bg-[var(--color-amber)] text-[var(--color-ink)] flex items-center justify-center font-mono font-bold text-sm">
                {step.number}
              </div>
              <h3 className="font-sans font-bold text-lg text-[var(--color-ink)]">
                {step.title}
              </h3>
            </div>
            
            <p className="font-sans text-[var(--color-ink)] text-sm leading-relaxed opacity-80">
              {step.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}
