import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PLANS } from "@/lib/plans";

export const metadata = { title: "Pricing — TourCraft" };

export default function Pricing() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1280px] px-8 py-16">
        <h1 className="h-display text-6xl">Simple plans that grow with you</h1>
        <p className="mt-4 text-xl text-muted">Start free. Upgrade when your tours start bringing in buyers.</p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <div key={p.id} className="overflow-hidden rounded-lg border border-line bg-white" style={{ borderTop: `5px solid ${p.accent}` }}>
              <div className="p-7">
                <h2 className="text-3xl text-plum-900">{p.name}</h2>
                <p className="mt-8 text-6xl text-plum-900">${p.price}</p>
                <p className="text-sm italic text-muted">Per month</p>
                {p.link ? (
                  <a href={`/signup?plan=${p.id}`} className="btn-primary mt-8 block text-center">Get {p.name}</a>
                ) : (
                  <Link href="/signup" className="btn-primary mt-8 block text-center">Start for free</Link>
                )}
              </div>
              <div className="m-3 rounded-md bg-cream p-5 text-plum-900">
                <p className="flex items-center gap-2 font-medium">
                  <span className="grid h-5 w-5 place-items-center rounded-sm text-[10px] text-white" style={{ background: p.accent }}>▶</span>
                  Included
                </p>
                <ul className="mt-3 space-y-1.5 pl-7 text-[14px] text-muted">
                  {p.features.map((f) => <li key={f}>- {f}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
