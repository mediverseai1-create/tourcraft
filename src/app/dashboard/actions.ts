"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { supabaseServer } from "@/lib/supabase-server";
import { tourSchema, type TourInput } from "@/lib/tour-schema";

type Result = { error?: string };

async function authed() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  return { sb, user };
}

function friendly(message: string) {
  const m = message.match(/PLAN_LIMIT: (.*)/);
  return m ? m[1] : message;
}

export async function createTour(formData: FormData) {
  const { sb, user } = await authed();
  const title = String(formData.get("title") ?? "").trim().slice(0, 120) || "Untitled tour";
  const { data, error } = await sb.from("tours").insert({ user_id: user.id, title }).select("id").single();
  if (error || !data) redirect("/dashboard/tours?error=create");
  redirect(`/dashboard/tours/${data.id}`);
}

export async function saveTour(id: string, input: TourInput): Promise<Result> {
  const parsed = tourSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid tour." };
  const { sb } = await authed();
  const { error } = await sb.from("tours").update(parsed.data).eq("id", id); // RLS: owner only
  if (error) return { error: friendly(error.message) };
  revalidatePath("/dashboard", "layout");
  return {};
}

export async function setTourStatus(id: string, status: "draft" | "published"): Promise<Result> {
  const { sb } = await authed();
  const { error } = await sb.from("tours").update({ status }).eq("id", id);
  if (error) return { error: friendly(error.message) }; // plan limit enforced by DB trigger
  revalidatePath("/dashboard", "layout");
  return {};
}

export async function deleteTour(id: string) {
  const { sb } = await authed();
  await sb.from("tours").delete().eq("id", id);
  revalidatePath("/dashboard", "layout");
  redirect("/dashboard/tours");
}

export async function updateName(formData: FormData) {
  const { sb, user } = await authed();
  const full_name = String(formData.get("full_name") ?? "").trim().slice(0, 80);
  await sb.from("profiles").update({ full_name }).eq("id", user.id);
  revalidatePath("/dashboard", "layout");
}

export async function signOut() {
  const sb = await supabaseServer();
  await sb.auth.signOut();
  redirect("/");
}

/** Called by the public viewer. Allowed by RLS only for published tours. */
export async function recordEvent(tourId: string, kind: "view" | "complete", stepIndex: number) {
  const sb = await supabaseServer();
  await sb.from("tour_events").insert({ tour_id: tourId, kind, step_index: Math.max(0, Math.min(40, stepIndex | 0)) });
}
