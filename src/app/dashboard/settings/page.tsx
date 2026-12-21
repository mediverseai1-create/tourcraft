import { requireUser } from "@/lib/supabase-server";
import { updateName } from "../actions";

export default async function Settings() {
  const { profile } = await requireUser();
  return (
    <div className="max-w-xl">
      <h1 className="h-display text-4xl">Settings</h1>
      <form action={updateName} className="mt-8 rounded-xl border border-line bg-white p-6">
        <label className="block text-sm text-muted">Email
          <input disabled value={profile.email ?? ""} className="mt-1 w-full rounded border border-line bg-cream px-3 py-3" />
        </label>
        <label className="mt-4 block text-sm text-muted">Name
          <input name="full_name" defaultValue={profile.full_name ?? ""} maxLength={80} className="mt-1 w-full rounded border border-line px-3 py-3 text-ink" />
        </label>
        <button className="btn-primary mt-5">Save</button>
      </form>
    </div>
  );
}
