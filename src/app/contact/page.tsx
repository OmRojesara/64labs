import type { Metadata } from "next";
import PageIntro from "@/components/site/PageIntro";
import ContactForm from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with 64Labs about a product idea, partnership, or project.",
};

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Contact"
        title="Have something worth building?"
        description="Tell us what you have in mind. We’d love to hear about your idea, your team, or the problem you’re working to solve."
      />
      <section className="bg-[var(--color-sage)] px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="max-w-sm">
            <h2 className="text-2xl font-bold text-[var(--color-ink)]">
              Start a conversation
            </h2>
            <p className="mt-4 leading-7 text-[var(--color-muted)]">
              Submitting this form opens your email app with your message
              addressed to us. You can review it before sending.
            </p>
            <a
              href="mailto:rojesaraom1@gmail.com"
              className="mt-6 inline-block font-semibold text-[var(--color-ink)] underline decoration-[var(--color-terracotta)] decoration-2 underline-offset-4"
            >
              rojesaraom1@gmail.com
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
