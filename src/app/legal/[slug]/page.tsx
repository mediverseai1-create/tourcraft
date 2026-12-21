import { notFound } from "next/navigation";
import { Shell } from "@/components/ContentPage";
import { LEGAL } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(LEGAL).map((slug) => ({ slug })); }

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = LEGAL[slug];
  if (!doc) notFound();
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-8 py-20">
        <h1 className="h-display text-5xl">{doc.title}</h1>
        {doc.body.map((p) => (<p key={p} className="mt-6 text-lg text-muted">{p}</p>))}
      </article>
    </Shell>
  );
}
