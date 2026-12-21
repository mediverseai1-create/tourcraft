import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { PRODUCTS } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PRODUCTS.find((x) => x.slug === slug);
  return { title: p ? `${p.title} — TourCraft` : "TourCraft" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = PRODUCTS.find((x) => x.slug === slug);
  if (!page) notFound();
  return <ContentPage page={page} />;
}
