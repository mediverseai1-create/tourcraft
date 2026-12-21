import { Shell } from "@/components/ContentPage";
import { ContactForm } from "@/components/ContactForm";

export const metadata = { title: "Contact & support — TourCraft" };

export default function Contact() {
  return (
    <Shell>
      <section className="mx-auto max-w-2xl px-8 py-16">
        <h1 className="h-display text-5xl">Contact and support</h1>
        <p className="mt-4 text-lg text-muted">Questions about plans, billing or how a feature works? Send a note and we will reply by email.</p>
        <ContactForm />
      </section>
    </Shell>
  );
}
