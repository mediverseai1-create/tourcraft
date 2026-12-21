export type Section = { title: string; body: string; points?: string[]; id?: string };
export type Page = {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  accent: string;
  sections: Section[];
};

export const PRODUCTS: Page[] = [
  {
    slug: "interactive-demos",
    eyebrow: "Product · Create",
    title: "Turn any web app into a tour people actually finish",
    lead: "Record a flow once, polish it in the editor, and share a clickable version of your product that works without a login, a sandbox or a call.",
    accent: "#7b4fb5",
    sections: [
      { id: "capture", title: "Capture in one pass", body: "Walk through your product with the capture tool running. Each click becomes a step with a snapshot of the screen, ready to edit.", points: ["Screenshot and short-video capture", "Automatic step ordering", "Sensitive text masked before it is saved"] },
      { id: "html", title: "HTML tours for pixel-true screens", body: "When a flat image is not enough, record the page as live HTML so text, hover states and responsive layout all stay crisp at any size.", points: ["Resizes cleanly on every device", "Swap text and logos per audience", "Keeps fonts and styling intact"] },
      { title: "Guide with hotspots and callouts", body: "Place pointers, tooltips, modals and chapters so viewers always know what to click next. Add branches when different roles care about different things.", points: ["Hotspots, modals and guided overlays", "Role-based branching paths", "Custom buttons and links to your pricing or signup"] },
      { title: "Publish anywhere", body: "Share a link, embed the tour in a page, drop it into an email or attach it to a deal room. One source, every channel.", points: ["Public link and iframe embed", "Password and email-gated tours", "Instant updates without re-embedding"] },
    ],
  },
  {
    slug: "website-agent",
    eyebrow: "Product · Engage",
    title: "A guide on your website that never takes a day off",
    lead: "The website agent greets visitors, answers questions using your own content, and points each person to the tour that fits what they are trying to do.",
    accent: "#f47c48",
    sections: [
      { title: "Answers grounded in your content", body: "The agent reads your tours, docs and pages, then replies with what you have actually published, and says so when it does not know.", points: ["Trained on content you choose", "Links to the matching tour or page", "Hand-off to a human when needed"] },
      { id: "leads", title: "Capture intent, not just emails", body: "Ask the right questions at the right moment and record the answers so your team sees what each visitor wanted before they reach out.", points: ["Configurable qualifying questions", "Leads saved to your workspace", "Export to CSV"] },
      { id: "personalize", title: "Personalize by audience", body: "Show a different greeting and starting tour by campaign, industry or returning status, without building separate pages.", points: ["Rules based on URL and UTM values", "Per-segment tour recommendations", "Preview before you go live"] },
    ],
  },
  {
    slug: "deal-rooms",
    eyebrow: "Product · Close",
    title: "One shared space for every stakeholder in the deal",
    lead: "Give each opportunity its own room with tours, documents, a mutual plan and a live feed of who has looked at what.",
    accent: "#1f6b5a",
    sections: [
      { title: "A single link for the whole buying group", body: "Instead of scattering attachments across threads, send one room that stays current as the deal moves.", points: ["Tours, files and notes in one place", "Branded with your logo and colors", "Access controlled per room"] },
      { title: "Mutual action plans", body: "Agree on milestones and owners with the buyer, tick them off together and keep both sides honest about timing.", points: ["Shared checklist with due dates", "Comments on any item", "Progress visible at a glance"] },
      { title: "See who is engaged", body: "Know when a new stakeholder opens the room, which materials they read and who has gone quiet.", points: ["Per-viewer activity timeline", "Alerts on first open", "Forwarded-link detection"] },
    ],
  },
  {
    slug: "analytics",
    eyebrow: "Product · Insights",
    title: "Find out what buyers care about, step by step",
    lead: "Every tour, agent chat and room reports back so you can fix weak steps and double down on what works.",
    accent: "#e8338f",
    sections: [
      { title: "Step-level engagement", body: "See completion rate, time per step and exact drop-off points for each tour.", points: ["Funnel by step", "Compare tours side by side", "Filter by source or audience"] },
      { title: "Visitor and account views", body: "Roll sessions up to the person or company so sales sees a full story instead of loose clicks.", points: ["Timeline per visitor", "Company-level summaries", "Searchable activity history"] },
      { title: "Exports and reports", body: "Download raw events or schedule a weekly summary for your team.", points: ["CSV export", "Weekly email digest", "Shareable report links"] },
    ],
  },
  {
    slug: "ai-assistant",
    eyebrow: "Product · AI",
    title: "Draft, translate and refine tours with an assistant",
    lead: "Describe your audience and goal; the assistant proposes a step outline, writes callout copy and tidies wording. You approve every change.",
    accent: "#6b0f45",
    sections: [
      { title: "Copy that fits each step", body: "Generate concise callouts from the screen content and your instructions, then edit freely.", points: ["Tone and length controls", "Rewrite a single step or the whole tour", "Nothing publishes without you"] },
      { title: "Translate in one click", body: "Create localized versions of a tour while keeping layout and branching intact.", points: ["Multiple target languages", "Side-by-side review", "Separate links per language"] },
      { title: "Usage you can see", body: "Each plan includes monthly AI credits. Your dashboard shows what is left, and requests pause cleanly at the limit.", points: ["Credit meter in the app", "Per-request usage log", "Upgrade prompt only when needed"] },
    ],
  },
];

export const SOLUTIONS: Page[] = [
  { slug: "product-marketing", eyebrow: "Solutions · Marketing", title: "Launch features with something people can click", lead: "Give every release a tour in place of a static announcement, and keep messaging consistent across site, email and sales.", accent: "#7b4fb5",
    sections: [
      { title: "Make launches tangible", body: "Publish a tour on release day and reuse it in blog posts, newsletters and in-app messages.", points: ["Reusable tour library", "Brand-consistent templates", "Update once, change everywhere"] },
      { title: "Learn which messages land", body: "Compare engagement between versions of a tour to see which framing resonates.", points: ["Variant comparison", "Step drop-off insight"] } ] },
  { slug: "growth", eyebrow: "Solutions · Marketing", title: "Raise conversion where interest peaks", lead: "Put short tours on high-intent pages and send visitors to signup at the moment they understand the value.", accent: "#e8338f",
    sections: [
      { title: "Tours on landing pages", body: "Replace a flat screenshot with an experience that lets visitors try the product in seconds.", points: ["Embeds in any page", "Campaign-specific versions"] },
      { title: "Measure the whole path", body: "Track from first view to signup so you can test and improve.", points: ["UTM-aware analytics", "Signup click tracking"] } ] },
  { slug: "sales", eyebrow: "Solutions · Sales", title: "Show up to every call with a tour built for that buyer", lead: "Personalize in minutes before a meeting and send a follow-up link that keeps the conversation moving.", accent: "#f47c48",
    sections: [
      { title: "Personalize fast", body: "Swap names, logos and sample data so the buyer sees their own world.", points: ["Per-prospect variables", "Duplicate and edit in a click"] },
      { title: "Follow up with context", body: "Send a room with the tour, pricing notes and next steps, then see who opened it.", points: ["Open notifications", "Engagement timeline"] } ] },
  { slug: "presales", eyebrow: "Solutions · Sales", title: "Scale technical demos without losing depth", lead: "Let buyers explore on their own for the basics so engineers spend live time on hard questions.", accent: "#1f6b5a",
    sections: [
      { title: "Self-serve evaluation", body: "Offer role-based paths so a security reviewer and an end user each get what they need.", points: ["Branching by role", "Technical deep-dive chapters"] },
      { title: "Reusable demo assets", body: "Keep a maintained library so every engineer starts from the same, current flow.", points: ["Shared workspace", "Version history"] } ] },
  { slug: "customer-success", eyebrow: "Solutions · CX & Product", title: "Get new customers to their first win sooner", lead: "Replace long onboarding emails with short guided tours tied to each milestone.", accent: "#6b0f45",
    sections: [
      { title: "Onboarding by milestone", body: "Send the right tour when an account reaches each stage, and see who has not started.", points: ["Role-specific paths", "Completion tracking"] },
      { title: "Teach new features", body: "Announce updates with a tour that shows exactly where to click.", points: ["Embeddable in help articles", "Always current"] } ] },
  { slug: "product-managers", eyebrow: "Solutions · CX & Product", title: "Test ideas and explain changes before you build", lead: "Mock a flow, gather reactions and share what is changing with the people who need to know.", accent: "#7b4fb5",
    sections: [
      { title: "Prototype with real screens", body: "Stitch together screens to show a proposed flow and collect feedback on it.", points: ["Quick to assemble", "Comment-friendly links"] },
      { title: "Communicate releases", body: "Give support, sales and customers a single tour that explains what is new.", points: ["One source of truth", "Analytics on who watched"] } ] },
];

export const LEGAL: Record<string, { title: string; body: string[] }> = {
  privacy: { title: "Privacy Policy", body: [
    "This is a starter policy for TourCraft and should be reviewed by counsel before launch.",
    "We collect the account details you provide (such as your email address), content you upload to build tours, and usage data about how tours are viewed.",
    "We use this information to run the service, provide support, enforce plan limits and improve the product. We do not sell personal data.",
    "You can request export or deletion of your data by contacting us through the contact page.",
  ] },
  terms: { title: "Terms of Service", body: [
    "This is a starter set of terms for TourCraft and should be reviewed by counsel before launch.",
    "You are responsible for the content you publish and for keeping your account credentials secure.",
    "Paid plans renew monthly until cancelled. Plan limits apply to published tours and AI credits.",
    "We may suspend accounts that abuse the service or violate applicable law.",
  ] },
};
