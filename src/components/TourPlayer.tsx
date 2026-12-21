"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { recordEvent } from "@/app/dashboard/actions";
import type { Step } from "@/lib/tour-schema";

export function TourPlayer({ id, title, description, steps }: { id: string; title: string; description: string; steps: Step[] }) {
  const [i, setI] = useState(0);
  const sent = useRef(false);
  const done = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true; // guards the dev double-invoke
    void recordEvent(id, "view", 0);
  }, [id]);

  useEffect(() => {
    if (steps.length && i === steps.length - 1 && !done.current) {
      done.current = true;
      void recordEvent(id, "complete", i);
    }
  }, [i, id, steps.length]);

  const s = steps[i];
  return (
    <main className="min-h-screen bg-cream px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="h-display text-4xl">{title}</h1>
        {description && <p className="mt-2 text-muted">{description}</p>}
        {!s ? (
          <p className="mt-10 rounded-xl bg-white p-8 text-muted">This tour has no steps yet.</p>
        ) : (
          <div className="mt-8 overflow-hidden rounded-xl border border-line bg-white">
            {s.imageUrl && /* eslint-disable-next-line @next/next/no-img-element */ <img src={s.imageUrl} alt={s.title} className="w-full border-b border-line" />}
            <div className="p-8">
              <p className="text-sm text-teal">Step {i + 1} of {steps.length}</p>
              <h2 className="mt-1 text-2xl text-plum-900">{s.title}</h2>
              <p className="mt-3 text-lg text-muted">{s.body}</p>
              <div className="mt-8 flex items-center justify-between">
                <button onClick={() => setI(i - 1)} disabled={i === 0} className="btn-outline disabled:opacity-40">Back</button>
                {i < steps.length - 1 ? (
                  <button onClick={() => setI(i + 1)} className="btn-primary">Next</button>
                ) : (
                  <Link href="/signup" className="btn-primary">Build your own tour</Link>
                )}
              </div>
            </div>
          </div>
        )}
        <p className="mt-6 text-center text-sm text-muted">Made with <Link href="/" className="underline">TourCraft</Link></p>
      </div>
    </main>
  );
}
