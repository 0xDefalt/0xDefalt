"use client";

import type { FormEvent } from "react";
import { Button } from "./components/wensity/button";
import { copy } from "./locales";
import type { Locale } from "@/domain/portfolio";

const field = "w-full rounded-[var(--primitive-radius-control)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-body focus-visible:outline-2 focus-visible:outline-[var(--primitive-ring)]";

export function ContactForm({ locale, email }: { locale: Locale; email: string }) {
  const labels = copy[locale];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const subject = String(data.get("subject")).trim();
    const message = String(data.get("message")).trim();
    const body = `${message}\r\n\r\n${name}`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <p className="text-body text-[var(--muted-foreground)]">
        {labels.contactHint}
      </p>
      <form className="mt-4 grid gap-4" onSubmit={submit}>
        <label className="grid gap-1.5 text-label">
          {labels.name}
          <input className={field} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} />
        </label>
        <label className="grid gap-1.5 text-label">
          {labels.subject}
          <input className={field} name="subject" required pattern=".*\S.*" maxLength={150} />
        </label>
        <label className="grid gap-1.5 text-label">
          {labels.message}
          <textarea className={field} name="message" required rows={5} maxLength={1500}
            onChange={({ currentTarget }) => currentTarget.setCustomValidity(currentTarget.value.trim() ? "" : labels.message)}
          />
        </label>
        <Button type="submit" className="justify-self-end">{labels.send}</Button>
      </form>
    </>
  );
}
