"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const sb = supabaseBrowser();
      if (mode === "signup") {
        const { data, error } = await sb.auth.signUp({
          email, password,
          options: { emailRedirectTo: `${location.origin}/auth/callback` },
        });
        if (error) throw error;
        if (data.session) router.push("/dashboard");
        else setMsg("Check your inbox to confirm your email, then log in.");
      } else {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-md rounded-xl border border-line bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-medium text-plum-900">{mode === "signup" ? "Create your free account" : "Welcome back"}</h1>
      <label className="mt-6 block text-sm text-muted">Work email
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded border border-line px-3 py-3 text-ink" />
      </label>
      <label className="mt-4 block text-sm text-muted">Password
        <input type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded border border-line px-3 py-3 text-ink" />
      </label>
      {msg && <p className="mt-4 text-sm text-plum-700">{msg}</p>}
      <button disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">
        {busy ? "Please wait…" : mode === "signup" ? "Sign up" : "Log in"}
      </button>
      {mode === "login" && <p className="mt-4 text-center text-sm"><Link className="text-plum-800 underline" href="/forgot-password">Forgot your password?</Link></p>}
      <p className="mt-5 text-center text-sm text-muted">
        {mode === "signup" ? <>Already have an account? <Link className="text-plum-800 underline" href="/login">Log in</Link></> : <>New here? <Link className="text-plum-800 underline" href="/signup">Sign up free</Link></>}
      </p>
    </form>
  );
}
