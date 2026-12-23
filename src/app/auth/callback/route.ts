import { redirect } from "next/navigation";
import { supabaseConfigured, supabaseServer } from "@/lib/supabase-server";

// Email links (sign-up confirmation, password reset) land here so the one-time
// code is exchanged for a session before any protected page is requested.
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const code = params.get("code");
  const next = params.get("next") ?? "/dashboard";
  const safeNext = /^\/(?![/\\])/.test(next) ? next : "/dashboard"; // same-site paths only

  let ok = false;
  if (code && supabaseConfigured()) {
    const sb = await supabaseServer();
    ok = !(await sb.auth.exchangeCodeForSession(code)).error;
  }
  redirect(ok ? safeNext : "/login"); // relative, so it works behind Hostinger's proxy
}
