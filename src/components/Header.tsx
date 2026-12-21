import Link from "next/link";
import { Logo } from "./Logo";

type Item = { label: string; href: string; desc?: string };
type Menu = { label: string; groups?: { title: string; blurb: string; items: Item[] }[]; href?: string };

export const MENUS: Menu[] = [
  {
    label: "Product",
    groups: [
      {
        title: "Create",
        blurb: "Capture any web app and turn it into a guided tour.",
        items: [
          { label: "Interactive Demos", href: "/product/interactive-demos" },
          { label: "Screenshot & Video Tours", href: "/product/interactive-demos#capture" },
          { label: "HTML Tours", href: "/product/interactive-demos#html" },
        ],
      },
      {
        title: "Engage",
        blurb: "Meet visitors on your site and guide them to value.",
        items: [
          { label: "Website Agent", href: "/product/website-agent" },
          { label: "Lead Capture", href: "/product/website-agent#leads" },
          { label: "Personalization", href: "/product/website-agent#personalize" },
        ],
      },
      {
        title: "Close",
        blurb: "Share one workspace with every stakeholder in the deal.",
        items: [
          { label: "Deal Rooms", href: "/product/deal-rooms" },
          { label: "Buyer Analytics", href: "/product/analytics" },
          { label: "AI Tour Assistant", href: "/product/ai-assistant" },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    groups: [
      {
        title: "Marketing",
        blurb: "Share product tours across your site and campaigns.",
        items: [
          { label: "Product Marketers", href: "/solutions/product-marketing" },
          { label: "Growth & Demand Gen", href: "/solutions/growth" },
        ],
      },
      {
        title: "Sales",
        blurb: "Personalize tours before, during and after every call.",
        items: [
          { label: "Sales Reps & AEs", href: "/solutions/sales" },
          { label: "Presales & SEs", href: "/solutions/presales" },
        ],
      },
      {
        title: "CX & Product",
        blurb: "Shorten time-to-value and drive real adoption.",
        items: [
          { label: "Customer Success", href: "/solutions/customer-success" },
          { label: "Product Managers", href: "/solutions/product-managers" },
        ],
      },
    ],
  },
  {
    label: "Customers",
    groups: [
      {
        title: "Stories",
        blurb: "How revenue teams use TourCraft.",
        items: [
          { label: "Customer Stories", href: "/customers" },
          { label: "Reviews", href: "/customers#reviews" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    groups: [
      {
        title: "Learn",
        blurb: "Guides, templates and playbooks.",
        items: [
          { label: "Blog", href: "/resources" },
          { label: "Tour Templates", href: "/resources#templates" },
          { label: "Help Center", href: "/contact" },
        ],
      },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];

// [background, foreground] chip colors per column, echoing the reference's tinted icon tiles
const CHIPS: [string, string][] = [["#ece3f7", "#7b4fb5"], ["#f6e9c8", "#c2571f"], ["#dcebe6", "#1f6b5a"]];

export function Header() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div className="mx-auto flex h-[64px] max-w-[1280px] items-center justify-between rounded-xl border border-line bg-white/95 px-3 shadow-sm sm:px-6 backdrop-blur">
        <Link href="/" aria-label="TourCraft home"><Logo /></Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {MENUS.map((m) =>
            m.href ? (
              <Link key={m.label} href={m.href} className="px-4 py-2 text-[17px] text-muted hover:text-ink">
                {m.label}
              </Link>
            ) : (
              <div key={m.label} className="group static">
                <button className="flex items-center gap-1.5 px-4 py-2 text-[17px] text-muted group-hover:text-ink">
                  {m.label}
                  <span className="text-[9px] text-muted/70 transition group-hover:rotate-180">▼</span>
                </button>
                <div className="invisible absolute left-3 right-3 top-[72px] mx-auto max-w-[1280px] rounded-xl border border-line bg-white p-8 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  <p className="mb-4 text-sm text-teal">Built For</p>
                  <div className="grid grid-cols-3 gap-10">
                    {m.groups!.map((g, gi) => (
                      <div key={g.title}>
                        <h3 className="text-2xl font-medium text-plum-800">{g.title}</h3>
                        <p className="mt-2 text-[15px] text-muted">{g.blurb}</p>
                        <ul className="mt-5 space-y-3">
                          {g.items.map((i) => (
                            <li key={i.href}>
                              <Link href={i.href} className="flex items-center justify-between rounded-md py-1 text-[16px] text-ink hover:text-plum-700">
                                <span className="flex items-center gap-3">
                                  <span className="grid h-8 w-8 place-items-center rounded-md text-sm font-semibold" style={{ background: CHIPS[gi % 3][0], color: CHIPS[gi % 3][1] }}>
                                    {i.label[0]}
                                  </span>
                                  {i.label}
                                </span>
                                <span className="text-muted/50">↗</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden whitespace-nowrap px-3 py-2 text-[17px] text-muted hover:text-ink sm:block">Log in</Link>
          <Link href="/signup" className="btn-outline whitespace-nowrap !px-3 !py-2 text-sm sm:!px-5 sm:!py-2.5 sm:text-base">Start for free</Link>
          <details className="group relative lg:hidden">
            <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded border border-line text-xl [&::-webkit-details-marker]:hidden" aria-label="Menu">☰</summary>
            <div className="absolute right-0 top-14 max-h-[75vh] w-72 overflow-y-auto rounded-xl border border-line bg-white p-5 shadow-xl">
              {MENUS.map((m) =>
                m.href ? (
                  <Link key={m.label} href={m.href} className="block py-2 text-lg text-ink">{m.label}</Link>
                ) : (
                  <div key={m.label} className="py-2">
                    <p className="text-lg text-ink">{m.label}</p>
                    <ul className="mt-1 space-y-1 border-l border-line pl-4">
                      {m.groups!.flatMap((g) => g.items).map((i) => (
                        <li key={i.href}><Link href={i.href} className="block py-1 text-muted">{i.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                )
              )}
              <Link href="/login" className="mt-3 block rounded border border-line py-2.5 text-center">Log in</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
