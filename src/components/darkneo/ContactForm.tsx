"use client";

import { FormEvent, useState } from "react";
import { contactEmail } from "@/data/company";

export default function ContactForm() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const details = String(formData.get("details") ?? "");
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nProject details:\n${details}`);

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setMessage("Your email app should open with your message ready to send.");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 border-2 border-[var(--color-ink)]/20 bg-[var(--color-lavender)]/60 p-6 md:p-8">
      <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--color-ink)]">
        Your name
        <input
          required
          name="name"
          autoComplete="name"
          className="border-2 border-[var(--color-ink)]/20 bg-white/80 px-3 py-3 font-normal outline-none focus:border-[var(--color-amber)]"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--color-ink)]">
        Email address
        <input
          required
          name="email"
          type="email"
          autoComplete="email"
          className="border-2 border-[var(--color-ink)]/20 bg-white/80 px-3 py-3 font-normal outline-none focus:border-[var(--color-amber)]"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--color-ink)]">
        What are you working on?
        <textarea
          required
          name="details"
          rows={5}
          className="resize-y border-2 border-[var(--color-ink)]/20 bg-white/80 px-3 py-3 font-normal outline-none focus:border-[var(--color-amber)]"
        />
      </label>
      <button
        type="submit"
        className="neo-shadow-ink self-start border-2 border-[var(--color-ink)] bg-[var(--color-amber)] px-6 py-3 font-mono text-sm font-bold uppercase tracking-widest text-[var(--color-ink)] transition-transform hover:-translate-y-0.5"
      >
        Prepare email
      </button>
      <p className="text-sm leading-relaxed text-[var(--color-ink)]/75">
        Prefer email? <a href={`mailto:${contactEmail}`} className="font-semibold underline underline-offset-4">{contactEmail}</a>. The form opens your email app; it does not send or store messages on this site.
      </p>
      {message && <p role="status" className="text-sm font-semibold text-[var(--color-ink)]">{message}</p>}
    </form>
  );
}
