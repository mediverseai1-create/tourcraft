import Link from "next/link";
import { Shell } from "@/components/ContentPage";

export default function NotFound() {
  return (
    <Shell>
      <section className="mx-auto max-w-xl px-8 py-28 text-center">
        <h1 className="h-display text-6xl">Page not found</h1>
        <p className="mt-4 text-muted">That link does not lead anywhere.</p>
        <Link href="/" className="btn-primary mt-8 inline-block">Back to home</Link>
      </section>
    </Shell>
  );
}
