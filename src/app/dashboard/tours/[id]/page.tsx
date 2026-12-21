import { notFound } from "next/navigation";
import { requireUser } from "@/lib/supabase-server";
import { TourEditor } from "@/components/TourEditor";
import type { Step } from "@/lib/tour-schema";

export default async function EditTour({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { sb, user, profile, plan } = await requireUser();
  const { data: tour } = await sb.from("tours").select("id,title,description,status,steps").eq("id", id).eq("user_id", user.id).maybeSingle();
  if (!tour) notFound();

  const [views, completes] = await Promise.all([
    sb.from("tour_events").select("id", { count: "exact", head: true }).eq("tour_id", id).eq("kind", "view"),
    sb.from("tour_events").select("id", { count: "exact", head: true }).eq("tour_id", id).eq("kind", "complete"),
  ]);

  return (
    <TourEditor
      userId={user.id}
      tour={{ id: tour.id, title: tour.title, description: tour.description, status: tour.status, steps: (tour.steps ?? []) as Step[] }}
      views={views.count ?? 0}
      completes={completes.count ?? 0}
      creditsLeft={Math.max(0, plan.aiCredits - profile.ai_credits_used)}
    />
  );
}
