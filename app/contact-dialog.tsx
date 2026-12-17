"use client";

import { Dialog } from "@base-ui/react/dialog";
import { useState, type FormEvent } from "react";
import { Button } from "./components/wensity/button";
import { IconClose } from "./components/wensity/icons/close";
import { copy, type Locale } from "./locales";

const field = "w-full rounded-[var(--primitive-radius-control)] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-body focus-visible:outline-2 focus-visible:outline-[var(--primitive-ring)]";

export function ContactDialog({ locale, email }: { locale: Locale; email: string }) {
  const labels = copy[locale];
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const subject = String(data.get("subject")).trim();
    const message = String(data.get("message")).trim();
    const body = `${message}\r\n\r\n${name}`;

    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "copy") {
      try {
        await navigator.clipboard.writeText(`${subject}\n\n${body}`);
        setStatus(labels.copied);
      } catch {
        form.querySelector("textarea")?.select();
        setStatus(labels.copyError);
      }
      return;
    }

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <Dialog.Root onOpenChange={() => setStatus("")}>
      <Dialog.Trigger render={<Button variant="outline" className="min-h-11 px-3.5">{labels.contact}</Button>} />
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-20 bg-[#11111b]/55" />
        <Dialog.Viewport className="fixed inset-0 z-20 grid place-items-center p-3">
          <Dialog.Popup
            data-surface="panel"
            className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-[var(--primitive-radius-surface)] p-5 shadow-xl outline-none"
          >
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-title">{labels.contact}</Dialog.Title>
              <Dialog.Close render={<Button variant="ghost" size="icon" aria-label={labels.closeContact}><IconClose /></Button>} />
            </div>
            <Dialog.Description className="mt-1 text-caption text-[var(--muted-foreground)]">
              {labels.contactHint} <a href={`mailto:${email}`} className="underline underline-offset-2">{email}</a>
            </Dialog.Description>
            <form className="mt-4 grid gap-4" onSubmit={submit} onInput={() => setStatus("")}>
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
              <div className="flex flex-wrap justify-end gap-2">
                <Button type="submit" variant="outline" value="copy">{labels.copyMessage}</Button>
                <Button type="submit">{labels.openEmail}</Button>
              </div>
              {status && <p role="status" className="text-caption">{status}</p>}
            </form>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
