"use client";

import type { FormEvent } from "react";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const subject = `Project inquiry from ${name}`;
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    const query = new URLSearchParams({ subject, body });

    window.location.href = `mailto:rojesaraom1@gmail.com?${query.toString()}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[var(--color-ink)]/10 bg-[var(--color-ivory)] p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--color-ink)]">
          Your name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            className="border border-[var(--color-ink)]/20 bg-white px-4 py-3 font-normal outline-none transition focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20"
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--color-ink)]">
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className="border border-[var(--color-ink)]/20 bg-white px-4 py-3 font-normal outline-none transition focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20"
          />
        </label>
      </div>
      <label className="mt-5 flex flex-col gap-2 text-sm font-semibold text-[var(--color-ink)]">
        What would you like to build?
        <textarea
          name="message"
          required
          rows={6}
          className="resize-y border border-[var(--color-ink)]/20 bg-white px-4 py-3 font-normal outline-none transition focus:border-[var(--color-terracotta)] focus:ring-2 focus:ring-[var(--color-terracotta)]/20"
        />
      </label>
      <button
        type="submit"
        className="mt-6 bg-[var(--color-terracotta)] px-6 py-3 font-bold text-white transition hover:bg-[var(--color-ink)]"
      >
        Open email app
      </button>
    </form>
  );
}
