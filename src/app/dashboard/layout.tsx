import Link from "next/link";
import { Logo } from "@/components/Logo";
import { DashNav } from "@/components/DashNav";
import { requireUser, supabaseConfigured } from "@/lib/supabase-server";
import { signOut } from "./actions";

export const metadata = { title: "Dashboard — TourCraft" };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!supabaseConfigured()) {
    return (
      <main className="mx-auto max-w-xl px-8 py-24">
        <h1 className="text-3xl text-plum-900">Supabase is not configured</h1>
        <p className="mt-3 text-muted">Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> (see <code>.env.example</code>), then restart.</p>
      </main>
    );
  }
  const { profile, plan } = await requireUser();
  return (
    <div className="min-h-screen bg-paper md:grid md:grid-cols-[250px_1fr]">
      <aside className="border-b border-line bg-white p-4 md:min-h-screen md:border-b-0 md:border-r md:p-6">
        <div className="mb-4 flex items-center justify-between md:mb-8 md:block">
          <Link href="/"><Logo /></Link>
          <form action={signOut} className="md:hidden"><button className="text-sm text-muted">Log out</button></form>
        </div>
        <DashNav />
        <div className="mt-8 hidden rounded-lg bg-cream p-4 text-sm md:block">
          <p className="truncate font-medium text-plum-900">{profile.full_name || profile.email}</p>
          <p className="mt-1 text-muted">{plan.name} plan</p>
          <form action={signOut}><button className="mt-3 text-plum-800 underline">Log out</button></form>
        </div>
      </aside>
      <main className="min-w-0 p-5 md:p-10">{children}</main>
    </div>
  );
}
