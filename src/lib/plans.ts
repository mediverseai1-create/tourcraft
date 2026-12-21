// Mapping of the supplied Stripe test links, in the order given: $47, $57, $97.
// Override via env vars in Hostinger if the links change.
export type Plan = {
  id: "free" | "starter" | "growth" | "premium";
  name: string;
  price: number;
  tagline: string;
  accent: string;
  tours: number; // monthly tour limit (-1 = unlimited)
  aiCredits: number;
  features: string[];
  link: string | null;
};

export const PLANS: Plan[] = [
  {
    id: "free", name: "Free", price: 0, accent: "#e8338f", tours: 3, aiCredits: 10,
    tagline: "Try the basics",
    features: ["Interactive tours", "Screenshot & video capture", "3 published tours", "10 AI credits / month"],
    link: null,
  },
  {
    id: "starter", name: "Starter", price: 47, accent: "#7b4fb5", tours: 15, aiCredits: 100,
    tagline: "For solo builders",
    features: ["Everything in Free", "15 published tours", "Lead capture forms", "100 AI credits / month"],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00",
  },
  {
    id: "growth", name: "Growth", price: 57, accent: "#1f6b5a", tours: 50, aiCredits: 400,
    tagline: "For growing teams",
    features: ["Everything in Starter", "HTML tours", "50 published tours", "Buyer analytics", "400 AI credits / month"],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01",
  },
  {
    id: "premium", name: "Premium", price: 97, accent: "#f47c48", tours: -1, aiCredits: 2000,
    tagline: "For revenue teams",
    features: ["Everything in Growth", "Unlimited tours", "Deal rooms", "Website agent", "2000 AI credits / month"],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_PREMIUM ?? "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02",
  },
];
