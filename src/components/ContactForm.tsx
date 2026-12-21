"use client";
import { useState } from "react";

export function ContactForm() {
  const [state, setState] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const data = Object.fromEntries(new FormData(f));
    setBusy(true); setState(null);
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Could not send your message.");
      setState({ ok: true, text: "Thanks, your message was sent." });
      f.reset();
    } catch (err) {
      setState({ ok: false, text: err instanceof Error ? err.message : "Could not send your message." });
    } finally { setBusy(false); }
  }

  const cls = "mt-1 w-full rounded border border-line bg-white px-3 py-3 text-ink";
  return (
    <form onSubmit={submit} className="mt-8 space-y-4">
      <label className="block text-sm text-muted">Name<input name="name" required maxLength={100} className={cls} /></label>
      <label className="block text-sm text-muted">Email<input name="email" type="email" required className={cls} /></label>
      <label className="block text-sm text-muted">Message<textarea name="message" required minLength={10} maxLength={4000} rows={6} className={cls} /></label>
      {state && <p className={state.ok ? "text-teal" : "text-red-700"}>{state.text}</p>}
      <button disabled={busy} className="btn-primary disabled:opacity-60">{busy ? "Sending…" : "Send message"}</button>
    </form>
  );
}
