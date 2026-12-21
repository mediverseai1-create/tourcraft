import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import type { Page } from "@/lib/content";

export function Shell({ children }: { children: React.ReactNode }) {
  return (<><Header /><main>{children}</main><Footer /></>);
}

export function SignupBand({ text = "Create a free account and build your first tour in minutes." }: { text?: string }) {
  return (
    <section className="bg-plum-900 py-20 text-center text-white">
      <h2 className="h-display mx-auto max-w-2xl text-4xl">{text}</h2>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/signup" className="rounded bg-white px-7 py-3.5 font-semibold text-plum-900">Start for free</Link>
        <Link href="/login" className="rounded border border-white/40 px-7 py-3.5 font-semibold">Log in</Link>
      </div>
    </section>
  );
}

export function ContentPage({ page }: { page: Page }) {
  return (
    <Shell>
      <section className="bg-gradient-to-b from-paper to-cream">
        <div className="mx-auto max-w-[1100px] px-8 pb-20 pt-16">
          <p className="text-teal">{page.eyebrow}</p>
          <h1 className="h-display mt-4 max-w-4xl text-[clamp(2.5rem,5.5vw,4.8rem)]">{page.title}</h1>
          <p className="mt-6 max-w-2xl text-xl text-muted">{page.lead}</p>
          <div className="mt-9 flex gap-3">
            <Link href="/signup" className="btn-primary">Start for free</Link>
            <Link href="/pricing" className="btn-outline">See pricing</Link>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1100px] space-y-6 px-8 py-20">
        {page.sections.map((s, i) => (
          <section id={s.id} key={s.title} className="grid scroll-mt-28 gap-8 rounded-xl border border-line bg-white p-10 md:grid-cols-2">
            <div>
              <span className="mb-4 block h-2 w-14 rounded" style={{ background: page.accent }} />
              <h2 className="text-3xl font-medium text-plum-900">{s.title}</h2>
              <p className="mt-4 text-lg text-muted">{s.body}</p>
            </div>
            <ul className={`space-y-3 self-center rounded-lg bg-cream p-6 ${i % 2 ? "md:order-first" : ""}`}>
              {(s.points ?? []).map((p) => (<li key={p} className="text-plum-900">✓ {p}</li>))}
            </ul>
          </section>
        ))}
      </div>
      <SignupBand />
    </Shell>
  );
}
