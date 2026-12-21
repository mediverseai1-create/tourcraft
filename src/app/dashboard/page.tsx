import Link from "next/link";
import { requireUser } from "@/lib/supabase-server";

function Stat({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-xl border border-line bg-white p-6">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-4xl text-plum-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function Meter({ label, used, limit }: { label: string; used: number; limit: number }) {
  const pct = limit < 0 ? 8 : Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  return (
    <div>
      <div className="flex justify-between text-sm"><span>{label}</span><span className="text-muted">{used} / {limit < 0 ? "unlimited" : limit}</span></div>
      <div className="mt-2 h-2 rounded bg-cream"><div className="h-2 rounded bg-plum-800" style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

export default async function Overview() {
  const { sb, profile, plan } = await requireUser();
  const count = async (q: PromiseLike<{ count: number | null }>) => (await q).count ?? 0;

  const [tours, published, views, completes, recent] = await Promise.all([
    count(sb.from("tours").select("id", { count: "exact", head: true })),
    count(sb.from("tours").select("id", { count: "exact", head: true }).eq("status", "published")),
    count(sb.from("tour_events").select("id", { count: "exact", head: true }).eq("kind", "view")),
    count(sb.from("tour_events").select("id", { count: "exact", head: true }).eq("kind", "complete")),
    sb.from("tours").select("id,title,status,updated_at").order("updated_at", { ascending: false }).limit(5),
  ]);
  const rate = views ? `${Math.round((completes / views) * 100)}%` : "–";

  return (
    <div className="max-w-5xl">
      <h1 className="h-display text-4xl">Welcome{profile.full_name ? `, ${profile.full_name}` : ""}</h1>
      <p className="mt-2 text-muted">Here is how your tours are doing.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Tours" value={tours} hint={`${published} published`} />
        <Stat label="Views" value={views} />
        <Stat label="Completions" value={completes} />
        <Stat label="Completion rate" value={rate} hint="completions ÷ views" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="rounded-xl border border-line bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl text-plum-900">Recent tours</h2>
            <Link href="/dashboard/tours" className="text-sm text-plum-800 underline">All tours</Link>
          </div>
          {recent.data?.length ? (
            <ul className="mt-4 divide-y divide-line">
              {recent.data.map((t) => (
                <li key={t.id}>
                  <Link href={`/dashboard/tours/${t.id}`} className="flex items-center justify-between py-3 hover:text-plum-700">
                    <span>{t.title}</span>
                    <span className={`rounded px-2 py-0.5 text-xs ${t.status === "published" ? "bg-[#dcebe6] text-teal" : "bg-cream text-muted"}`}>{t.status}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-muted">No tours yet. <Link href="/dashboard/tours" className="text-plum-800 underline">Create your first one.</Link></p>
          )}
        </section>

        <section className="space-y-5 rounded-xl border border-line bg-white p-6">
          <h2 className="text-xl text-plum-900">{plan.name} plan usage</h2>
          <Meter label="Published tours" used={published} limit={plan.tours} />
          <Meter label="AI credits this month" used={profile.ai_credits_used} limit={plan.aiCredits} />
          {plan.id !== "premium" && <Link href="/dashboard/billing" className="btn-outline block text-center">Upgrade plan</Link>}
        </section>
      </div>
    </div>
  );
}
