import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { PLANS, type Plan } from "./plans";

export function supabaseConfigured() {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

export async function supabaseServer() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try { list.forEach(({ name, value, options }) => store.set(name, value, options)); } catch { /* called from a Server Component; proxy refreshes the session */ }
      },
    },
  });
}

export type Profile = { id: string; email: string | null; full_name: string | null; plan: Plan["id"]; ai_credits_used: number };

/** For dashboard pages: returns the signed-in user, profile and plan, or redirects to /login. */
export async function requireUser() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data } = await sb.from("profiles").select("id,email,full_name,plan,ai_credits_used").eq("id", user.id).maybeSingle();
  const profile: Profile = data ?? { id: user.id, email: user.email ?? null, full_name: null, plan: "free", ai_credits_used: 0 };
  const plan = PLANS.find((p) => p.id === profile.plan) ?? PLANS[0];
  return { sb, user, profile, plan };
}
