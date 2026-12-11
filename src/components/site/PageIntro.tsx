type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageIntro({
  eyebrow,
  title,
  description,
}: PageIntroProps) {
  return (
    <section className="dot-grid bg-[var(--color-ivory)] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-terracotta)]">
          {eyebrow}
        </p>
        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-[var(--color-ink)] md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
          {description}
        </p>
      </div>
    </section>
  );
}
