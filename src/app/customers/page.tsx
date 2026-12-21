import { Shell, SignupBand } from "@/components/ContentPage";

export const metadata = { title: "Customers — TourCraft" };

const scenarios = [
  { who: "B2B software team", what: "Replaced a static feature screenshot on a pricing page with a four-step tour and linked it to signup.", tag: "Growth" },
  { who: "Solo founder", what: "Built a single tour, embedded it on the homepage and shared the same link in outbound emails.", tag: "Marketing" },
  { who: "Customer success lead", what: "Sent role-specific onboarding tours at each milestone and tracked who had finished.", tag: "Onboarding" },
];

export default function Customers() {
  return (
    <Shell>
      <section className="mx-auto max-w-[1100px] px-8 py-16">
        <p className="text-teal">Customers</p>
        <h1 className="h-display mt-4 text-6xl">How teams put tours to work</h1>
        <p className="mt-6 max-w-2xl text-xl text-muted">
          TourCraft is new, so we are not publishing customer quotes yet. Below are sample scenarios showing common ways teams use the product.
        </p>
        <p className="mt-3 inline-block rounded bg-cream px-3 py-1 text-sm text-muted">Sample scenarios, not customer testimonials</p>
        <div id="reviews" className="mt-12 grid gap-6 md:grid-cols-3">
          {scenarios.map((s) => (
            <div key={s.who} className="rounded-xl border border-line bg-white p-7">
              <span className="text-sm text-brand-pink">{s.tag}</span>
              <h2 className="mt-2 text-2xl text-plum-900">{s.who}</h2>
              <p className="mt-3 text-muted">{s.what}</p>
            </div>
          ))}
        </div>
      </section>
      <SignupBand text="Be one of our first success stories." />
    </Shell>
  );
}
