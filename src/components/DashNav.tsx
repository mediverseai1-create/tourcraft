"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  ["/dashboard", "Overview"],
  ["/dashboard/tours", "Tours"],
  ["/dashboard/billing", "Billing"],
  ["/dashboard/settings", "Settings"],
] as const;

export function DashNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col">
      {items.map(([href, label]) => {
        const active = href === "/dashboard" ? path === href : path.startsWith(href);
        return (
          <Link key={href} href={href}
            className={`whitespace-nowrap rounded-md px-4 py-2.5 text-[15px] ${active ? "bg-plum-800 text-white" : "text-muted hover:bg-cream hover:text-ink"}`}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
