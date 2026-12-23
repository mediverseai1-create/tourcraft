"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase";

export function PasswordForm({ mode }: { mode: "forgot" | "reset" }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg(null);
    try {
      const sb = supabaseBrowser();
      if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(value, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setMsg("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password: value });
        if (error) throw error;
        router.push("/dashboard");
      }
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    } finally { setBusy(false); }
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-md rounded-xl border border-line bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-medium text-plum-900">{mode === "forgot" ? "Reset your password" : "Choose a new password"}</h1>
      <label className="mt-6 block text-sm text-muted">{mode === "forgot" ? "Email" : "New password (8+ characters)"}
        <input type={mode === "forgot" ? "email" : "password"} required minLength={mode === "reset" ? 8 : undefined} value={value}
          onChange={(e) => setValue(e.target.value)} className="mt-1 w-full rounded border border-line px-3 py-3 text-ink" />
      </label>
      {msg && <p className="mt-4 text-sm text-plum-700">{msg}</p>}
      <button disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">{busy ? "Please wait…" : mode === "forgot" ? "Send reset link" : "Update password"}</button>
    </form>
  );
}
