import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const features = [
  { c: "bg-violet", t: "Interactive tours", d: "Capture screens from any web app and add hotspots, callouts and branching paths. Publish with a link or an embed." },
  { c: "bg-brand-orange", t: "Website agent", d: "A guide that greets visitors, answers questions from your own content and walks them into the right tour." },
  { c: "bg-teal", t: "Deal rooms", d: "One shared workspace per opportunity: tours, docs, mutual plans and a live view of who engaged." },
  { c: "bg-brand-pink", t: "Buyer analytics", d: "See which steps hold attention, which stakeholders were looped in and where interest drops off." },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-texture relative overflow-hidden bg-gradient-to-b from-paper via-[#fbf3ee] to-[#f3d9d2] pb-44">
          <div className="mx-auto max-w-[1280px] px-8 pt-14">
            <h1 className="h-display text-[clamp(3rem,7.4vw,6.6rem)] text-ink">
              The buyer experience platform
              <br />
              to <span className="text-plum-800">turn visitors into champions</span>
            </h1>
            <div className="mt-14 flex flex-col justify-between gap-8 border-t border-line pt-10 md:flex-row md:items-center">
              <p className="max-w-xl text-2xl leading-snug text-muted">
                Interactive tours, website agents and deal rooms for every stage of buying — from curious to signed.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/signup" className="btn-primary text-lg">Start for free</Link>
                <Link href="/login" className="btn-outline text-lg">Log in</Link>
              </div>
            </div>
          </div>
          <svg className="absolute inset-x-0 bottom-0 h-40 w-full" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9958a" /><stop offset="1" stopColor="#b5586a" /></linearGradient>
              <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a04a63" /><stop offset="1" stopColor="#6b0f45" /></linearGradient>
            </defs>
            <path d="M0 160V90C150 40 290 40 420 80S700 130 900 70s360-40 540 20v70Z" fill="url(#hill1)" opacity=".8" />
            <path d="M0 160V120C200 70 330 90 520 110s470-60 920-10v60Z" fill="url(#hill2)" opacity=".85" />
          </svg>
        </section>

        <section className="mx-auto max-w-[1280px] px-8 py-24">
          <p className="text-teal">One platform</p>
          <h2 className="h-display mt-3 max-w-3xl text-5xl">Everything a buyer needs, in the order they need it</h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.t} className="rounded-xl border border-line bg-cream p-7">
                <span className={`mb-6 block h-10 w-10 rounded-lg ${f.c}`} />
                <h3 className="text-xl font-semibold text-plum-900">{f.t}</h3>
                <p className="mt-3 text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-plum-900 py-24 text-center text-white">
          <h2 className="h-display mx-auto max-w-3xl text-5xl">Publish your first tour today</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">Create a free account and be live in minutes. No credit card needed.</p>
          <Link href="/signup" className="mt-8 inline-block rounded bg-white px-7 py-4 text-lg font-semibold text-plum-900">Start for free</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
