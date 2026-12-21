import { Shell, SignupBand } from "@/components/ContentPage";

export const metadata = { title: "About — TourCraft" };

export default function About() {
  return (
    <Shell>
      <section className="mx-auto max-w-[1000px] px-8 py-16">
        <p className="text-teal">About</p>
        <h1 className="h-display mt-4 text-6xl">We help products explain themselves</h1>
        <p className="mt-8 text-xl text-muted">
          Buyers want to see how software works before they talk to anyone. TourCraft gives teams a way to show it: clickable tours, a guide on the website, and shared rooms for the people involved in a decision.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            ["Show, don't tell", "A working walkthrough beats a paragraph of claims."],
            ["Respect the buyer's time", "Short paths, clear next steps, no forced forms."],
            ["Be straight about limits", "Plans, usage and AI credits are visible in the app."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-line bg-white p-7">
              <h2 className="text-xl font-semibold text-plum-900">{t}</h2>
              <p className="mt-2 text-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <SignupBand />
    </Shell>
  );
}
