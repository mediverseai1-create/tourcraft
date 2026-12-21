import { notFound } from "next/navigation";
import { supabaseConfigured, supabaseServer } from "@/lib/supabase-server";
import { TourPlayer } from "@/components/TourPlayer";
import type { Step } from "@/lib/tour-schema";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function PublicTour({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id) || !supabaseConfigured()) notFound();
  const sb = await supabaseServer();
  // RLS exposes only published tours to non-owners.
  const { data } = await sb.from("tours").select("id,title,description,status,steps").eq("id", id).eq("status", "published").maybeSingle();
  if (!data) notFound();
  return <TourPlayer id={data.id} title={data.title} description={data.description} steps={(data.steps ?? []) as Step[]} />;
}
