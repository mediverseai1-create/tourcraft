import Link from "next/link";
import { requireUser } from "@/lib/supabase-server";
import { createTour } from "../actions";

export default async function Tours({ searchParams }: { searchParams: Promise<{ q?: string; error?: string }> }) {
  const { q, error } = await searchParams;
  const { sb } = await requireUser();
  let query = sb.from("tours").select("id,title,description,status,steps,updated_at").order("updated_at", { ascending: false });
  if (q) query = query.ilike("title", `%${q.replace(/[%_]/g, "")}%`);
  const { data: tours } = await query;

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="h-display text-4xl">Tours</h1>
        <form action={createTour} className="flex gap-2">
          <input name="title" placeholder="New tour title" maxLength={120} className="w-56 rounded border border-line bg-white px-3 py-2.5" />
          <button className="btn-primary !py-2.5">Create</button>
        </form>
      </div>
      {error && <p className="mt-4 text-red-700">Could not create the tour. Check that the database migration has been run.</p>}

      <form className="mt-6"><input name="q" defaultValue={q} placeholder="Search tours…" className="w-full max-w-sm rounded border border-line bg-white px-3 py-2.5" /></form>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {(tours ?? []).map((t) => (
          <Link key={t.id} href={`/dashboard/tours/${t.id}`} className="rounded-xl border border-line bg-white p-6 hover:border-plum-700">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-xl text-plum-900">{t.title}</h2>
              <span className={`rounded px-2 py-0.5 text-xs ${t.status === "published" ? "bg-[#dcebe6] text-teal" : "bg-cream text-muted"}`}>{t.status}</span>
            </div>
            <p className="mt-2 line-clamp-2 text-muted">{t.description || "No description yet."}</p>
            <p className="mt-4 text-xs text-muted">{Array.isArray(t.steps) ? t.steps.length : 0} steps · updated {new Date(t.updated_at).toLocaleDateString()}</p>
          </Link>
        ))}
        {!tours?.length && <p className="text-muted">{q ? "No tours match that search." : "No tours yet. Name one above and press Create."}</p>}
      </div>
    </div>
  );
}
