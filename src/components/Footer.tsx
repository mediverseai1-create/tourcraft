import Link from "next/link";
import { Logo } from "./Logo";

const cols = [
  { t: "Product", l: [["Interactive Demos", "/product/interactive-demos"], ["Website Agent", "/product/website-agent"], ["Deal Rooms", "/product/deal-rooms"], ["Analytics", "/product/analytics"], ["AI Assistant", "/product/ai-assistant"]] },
  { t: "Solutions", l: [["Product Marketing", "/solutions/product-marketing"], ["Growth", "/solutions/growth"], ["Sales", "/solutions/sales"], ["Presales", "/solutions/presales"], ["Customer Success", "/solutions/customer-success"]] },
  { t: "Company", l: [["About", "/about"], ["Customers", "/customers"], ["Pricing", "/pricing"], ["Contact", "/contact"]] },
  { t: "Resources", l: [["Blog & Guides", "/resources"], ["Templates", "/resources#templates"], ["Privacy", "/legal/privacy"], ["Terms", "/legal/terms"]] },
];

export function Footer() {
  return (
    <footer className="bg-plum-950 text-white">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-8 py-20 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-white/60">Interactive tours, website agents and deal rooms that help buyers say yes faster.</p>
          <Link href="/signup" className="mt-6 inline-block rounded bg-white px-5 py-3 font-semibold text-plum-900">Start for free</Link>
        </div>
        {cols.map((c) => (
          <div key={c.t}>
            <h4 className="mb-4 font-semibold">{c.t}</h4>
            <ul className="space-y-3 text-white/65">
              {c.l.map(([n, h]) => (
                <li key={h}><Link href={h} className="hover:text-white">{n}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} TourCraft. All rights reserved.
      </div>
    </footer>
  );
}
