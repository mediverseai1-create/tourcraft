import { Shell, SignupBand } from "@/components/ContentPage";

export const metadata = { title: "Resources — TourCraft" };

const guides = [
  { t: "Planning a tour that gets finished", d: "Keep it to five to eight steps, lead with the outcome the viewer wants, and end on one clear action. Cut any step that only describes a menu." },
  { t: "Choosing between screenshot and HTML capture", d: "Use screenshots for fast, stable walkthroughs. Use HTML capture when text needs to stay sharp, or when you want to swap names and data per audience." },
  { t: "Writing callouts people read", d: "One idea per callout, starting with a verb. Replace feature names with what the viewer is trying to do." },
  { t: "Running a deal room well", d: "Create one room per opportunity, agree on a mutual plan in the first week, and review the activity timeline before each call." },
];

const templates = [
  { t: "Product overview", d: "Five steps from dashboard to first result." },
  { t: "Onboarding checklist", d: "Role-based path with a milestone per step." },
  { t: "Feature launch", d: "Before-and-after view with a signup button." },
  { t: "Security walkthrough", d: "Short tour aimed at technical reviewers." },
];

export default function Resources() {
  return (
    <Shell>
      <section className="mx-auto max-w-[1100px] px-8 py-16">
        <p className="text-teal">Resources</p>
        <h1 className="h-display mt-4 text-6xl">Playbooks for better tours</h1>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {guides.map((g) => (
            <article key={g.t} className="rounded-xl border border-line bg-white p-8">
              <h2 className="text-2xl text-plum-900">{g.t}</h2>
              <p className="mt-3 text-muted">{g.d}</p>
            </article>
          ))}
        </div>
        <h2 id="templates" className="h-display mt-20 scroll-mt-28 text-4xl">Tour templates</h2>
        <p className="mt-3 text-muted">Starting points you can pick from after you sign up.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {templates.map((t) => (
            <div key={t.t} className="rounded-xl bg-cream p-6">
              <h3 className="text-lg font-semibold text-plum-900">{t.t}</h3>
              <p className="mt-2 text-sm text-muted">{t.d}</p>
            </div>
          ))}
        </div>
      </section>
      <SignupBand />
    </Shell>
  );
}
