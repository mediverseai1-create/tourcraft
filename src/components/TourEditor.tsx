"use client";
import { useState, useTransition } from "react";
import { saveTour, setTourStatus, deleteTour } from "@/app/dashboard/actions";
import { supabaseBrowser } from "@/lib/supabase";
import type { Step } from "@/lib/tour-schema";

type Tour = { id: string; title: string; description: string; status: string; steps: Step[] };

type AiBody =
  | { action: "outline"; goal: string; audience: string; count: number }
  | { action: "rewrite"; title: string; body: string; style: string }
  | { action: "translate"; language: string; steps: { title: string; body: string }[] };

export function TourEditor({ tour, userId, views, completes, creditsLeft }: { tour: Tour; userId: string; views: number; completes: number; creditsLeft: number }) {
  const [credits, setCredits] = useState(creditsLeft);
  const [aiBusy, setAiBusy] = useState<string | null>(null);
  const [goal, setGoal] = useState("");
  const [audience, setAudience] = useState("");
  const [count, setCount] = useState(6);
  const [language, setLanguage] = useState("Spanish");

  /** Calls the server AI route. Returns the JSON on success; shows the error otherwise. */
  async function ai(key: string, body: AiBody) {
    setAiBusy(key); setMsg(null);
    try {
      const r = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (typeof j.remaining === "number") setCredits(j.remaining);
      if (!r.ok) { setMsg({ ok: false, text: j.error ?? "The AI request failed." }); return null; }
      return j;
    } finally { setAiBusy(null); }
  }
  async function generate() {
    const j = await ai("outline", { action: "outline", goal, audience, count });
    if (j) {
      setSteps((s) => [...s, ...(j.steps as { title: string; body: string }[]).map((x) => ({ id: crypto.randomUUID(), title: x.title, body: x.body, imageUrl: null }))]);
      setMsg({ ok: true, text: "Steps added below. Review them, then Save." });
    }
  }
  async function rewrite(i: number, style: string) {
    const j = await ai(`rw${i}`, { action: "rewrite", title: steps[i].title, body: steps[i].body, style });
    if (j) { patch(i, { title: j.step.title, body: j.step.body }); setMsg({ ok: true, text: `Step ${i + 1} rewritten. Save to keep it.` }); }
  }
  async function translate() {
    const j = await ai("tr", { action: "translate", language, steps: steps.map(({ title, body }) => ({ title, body })) });
    if (j) {
      setSteps((s) => s.map((x, k) => ({ ...x, title: j.steps[k].title, body: j.steps[k].body })));
      setMsg({ ok: true, text: `Translated to ${language}. Save to keep it, or reload to discard.` });
    }
  }
  const [title, setTitle] = useState(tour.title);
  const [description, setDescription] = useState(tour.description);
  const [steps, setSteps] = useState<Step[]>(tour.steps);
  const [status, setStatus] = useState(tour.status);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const [uploading, setUploading] = useState<string | null>(null);

  const patch = (i: number, p: Partial<Step>) => setSteps((s) => s.map((x, j) => (j === i ? { ...x, ...p } : x)));
  const move = (i: number, d: -1 | 1) => setSteps((s) => {
    const j = i + d; if (j < 0 || j >= s.length) return s;
    const c = [...s]; [c[i], c[j]] = [c[j], c[i]]; return c;
  });

  function save() {
    start(async () => {
      const r = await saveTour(tour.id, { title, description, steps });
      setMsg(r.error ? { ok: false, text: r.error } : { ok: true, text: "Saved." });
    });
  }
  function toggle() {
    start(async () => {
      const s = await saveTour(tour.id, { title, description, steps });
      if (s.error) return setMsg({ ok: false, text: s.error });
      const next = status === "published" ? "draft" : "published";
      const r = await setTourStatus(tour.id, next);
      if (r.error) return setMsg({ ok: false, text: r.error });
      setStatus(next);
      setMsg({ ok: true, text: next === "published" ? "Published." : "Moved back to draft." });
    });
  }

  async function upload(stepId: string, i: number, file: File) {
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) return setMsg({ ok: false, text: "Choose an image under 5 MB." });
    setUploading(stepId);
    try {
      const sb = supabaseBrowser();
      const path = `${userId}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "_")}`;
      const { error } = await sb.storage.from("tour-assets").upload(path, file);
      if (error) throw error;
      patch(i, { imageUrl: sb.storage.from("tour-assets").getPublicUrl(path).data.publicUrl });
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : "Upload failed." });
    } finally { setUploading(null); }
  }

  const field = "mt-1 w-full rounded border border-line bg-white px-3 py-2.5 text-ink";
  const link = typeof window !== "undefined" ? `${location.origin}/t/${tour.id}` : `/t/${tour.id}`;

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="h-display text-4xl">Edit tour</h1>
        <div className="flex gap-2">
          <button onClick={save} disabled={pending} className="btn-outline !py-2.5 disabled:opacity-60">Save</button>
          <button onClick={toggle} disabled={pending} className="btn-primary !py-2.5 disabled:opacity-60">
            {status === "published" ? "Unpublish" : "Publish"}
          </button>
        </div>
      </div>
      {msg && <p className={`mt-3 text-sm ${msg.ok ? "text-teal" : "text-red-700"}`}>{msg.text}</p>}

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 rounded-lg bg-cream px-4 py-3 text-sm text-muted">
        <span>Status: <strong className="text-plum-900">{status}</strong></span>
        <span>{views} views · {completes} completions</span>
        {status === "published" && <a className="text-plum-800 underline" href={`/t/${tour.id}`} target="_blank" rel="noreferrer">{link}</a>}
      </div>

      <label className="mt-6 block text-sm text-muted">Title<input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} className={field} /></label>
      <label className="mt-4 block text-sm text-muted">Description<textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={1000} rows={3} className={field} /></label>

      <section className="mt-8 rounded-xl border border-line bg-cream p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl text-plum-900">AI assistant</h2>
          <span className="text-sm text-muted">{credits} credits left · 1 per request</span>
        </div>
        <p className="mt-1 text-sm text-muted">Suggestions are added to the editor only. Nothing is saved or published until you do it.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-[2fr_1fr_90px]">
          <input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="What should viewers learn or do? (e.g. set up their first dashboard)" maxLength={400} className={field} />
          <input value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="Audience (optional)" maxLength={200} className={field} />
          <select value={count} onChange={(e) => setCount(Number(e.target.value))} className={field} aria-label="Number of steps">
            {[3, 4, 5, 6, 7, 8, 10].map((n) => <option key={n} value={n}>{n} steps</option>)}
          </select>
        </div>
        <button onClick={generate} disabled={aiBusy !== null || goal.trim().length < 5} className="btn-primary mt-3 !py-2.5 disabled:opacity-50">
          {aiBusy === "outline" ? "Writing…" : "Generate steps"}
        </button>
        {steps.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <input value={language} onChange={(e) => setLanguage(e.target.value)} maxLength={40} className="w-40 rounded border border-line bg-white px-3 py-2" aria-label="Target language" />
            <button onClick={translate} disabled={aiBusy !== null || language.trim().length < 2} className="btn-outline !px-4 !py-2 disabled:opacity-50">
              {aiBusy === "tr" ? "Translating…" : "Translate all steps"}
            </button>
          </div>
        )}
      </section>

      <h2 className="mt-10 text-2xl text-plum-900">Steps ({steps.length})</h2>
      <ol className="mt-4 space-y-4">
        {steps.map((s, i) => (
          <li key={s.id} className="rounded-xl border border-line bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-plum-800">Step {i + 1}</span>
              <div className="flex gap-1 text-sm">
                <button onClick={() => move(i, -1)} disabled={i === 0} className="rounded border border-line px-2 py-1 disabled:opacity-30" aria-label="Move up">↑</button>
                <button onClick={() => move(i, 1)} disabled={i === steps.length - 1} className="rounded border border-line px-2 py-1 disabled:opacity-30" aria-label="Move down">↓</button>
                <button onClick={() => setSteps((x) => x.filter((_, j) => j !== i))} className="rounded border border-line px-2 py-1 text-red-700">Remove</button>
              </div>
            </div>
            <input value={s.title} onChange={(e) => patch(i, { title: e.target.value })} placeholder="Step title" maxLength={120} className={field} />
            <textarea value={s.body} onChange={(e) => patch(i, { body: e.target.value })} placeholder="What should the viewer do or notice?" maxLength={600} rows={2} className={field} />
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <select
                disabled={aiBusy !== null || (!s.title && !s.body)} value="" aria-label="Rewrite with AI"
                onChange={(e) => e.target.value && rewrite(i, e.target.value)}
                className="rounded border border-line bg-white px-2 py-2 disabled:opacity-50">
                <option value="">{aiBusy === `rw${i}` ? "Rewriting…" : "✦ Rewrite with AI"}</option>
                {["clearer", "shorter", "friendlier", "more formal"].map((o) => <option key={o} value={o}>Make it {o}</option>)}
              </select>
              <label className="cursor-pointer rounded border border-line px-3 py-2 hover:bg-cream">
                {uploading === s.id ? "Uploading…" : s.imageUrl ? "Replace screenshot" : "Upload screenshot"}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && upload(s.id, i, e.target.files[0])} />
              </label>
              {s.imageUrl && <button onClick={() => patch(i, { imageUrl: null })} className="text-muted underline">Remove image</button>}
            </div>
            {s.imageUrl && /* eslint-disable-next-line @next/next/no-img-element */ <img src={s.imageUrl} alt="" className="mt-3 max-h-48 rounded border border-line" />}
          </li>
        ))}
      </ol>
      <button onClick={() => setSteps((x) => [...x, { id: crypto.randomUUID(), title: "", body: "", imageUrl: null }])} className="btn-outline mt-4">+ Add step</button>

      <div className="mt-14 border-t border-line pt-6">
        <button
          onClick={() => confirm("Delete this tour permanently? This cannot be undone.") && start(() => deleteTour(tour.id))}
          className="text-sm text-red-700 underline">Delete tour</button>
      </div>
    </div>
  );
}
