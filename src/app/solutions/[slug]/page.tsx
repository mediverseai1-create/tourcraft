import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { SOLUTIONS } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return SOLUTIONS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = SOLUTIONS.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — TourCraft` : "TourCraft" };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = SOLUTIONS.find((x) => x.slug === slug);
  if (!page) notFound();
  return <ContentPage page={page} />;
}
