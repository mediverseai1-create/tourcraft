import { requireUser } from "@/lib/supabase-server";
import { PLANS } from "@/lib/plans";

export default async function Billing() {
  const { user, profile, plan } = await requireUser();
  const rank = (id: string) => PLANS.findIndex((p) => p.id === id);

  const href = (link: string) => {
    const u = new URL(link);
    u.searchParams.set("client_reference_id", user.id); // lets the webhook match the payment to this account
    if (user.email) u.searchParams.set("prefilled_email", user.email);
    return u.toString();
  };

  return (
    <div className="max-w-5xl">
      <h1 className="h-display text-4xl">Billing</h1>
      <p className="mt-2 text-muted">You are on the <strong className="text-plum-900">{plan.name}</strong> plan{plan.price ? ` ($${plan.price}/month)` : ""}.</p>
      <p className="mt-1 text-sm text-muted">AI credits used: {profile.ai_credits_used} of {plan.aiCredits}.</p>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p) => {
          const current = p.id === plan.id;
          return (
            <div key={p.id} className="rounded-xl border border-line bg-white p-6" style={{ borderTop: `4px solid ${p.accent}` }}>
              <h2 className="text-2xl text-plum-900">{p.name}</h2>
              <p className="mt-3 text-4xl text-plum-900">${p.price}<span className="text-sm text-muted"> /mo</span></p>
              <ul className="mt-4 space-y-1 text-sm text-muted">{p.features.map((f) => <li key={f}>- {f}</li>)}</ul>
              {current ? (
                <p className="mt-5 rounded bg-cream py-2.5 text-center text-sm text-plum-900">Current plan</p>
              ) : p.link && rank(p.id) > rank(plan.id) ? (
                <a href={href(p.link)} className="btn-primary mt-5 block text-center">Upgrade to {p.name}</a>
              ) : (
                <p className="mt-5 text-center text-xs text-muted">Contact us to change down</p>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-6 text-sm text-muted">
        Paid access switches on only after Stripe confirms your payment to our server, which can take a minute. Refresh this page after checkout.
      </p>
    </div>
  );
}
