"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownToLine, Building2, Gift, User, Wrench } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  LayoutSlideOverSections,
  LayoutSlideOverTabs,
  useLayoutSlideOverStore,
} from "@/stores/layout-slide-over-store";

const FOOTER_LINKS = [
  { href: "/user/owner/properties", label: "Mes logements", icon: Building2 },
  { href: "/user/owner/finances/received-transfers", label: "Mes virements", icon: ArrowDownToLine },
  { href: "/user/owner/interventions", label: "Incidents", icon: Wrench },
  { href: "/user/owner/parrainage", label: "Parrainage", icon: Gift, openSponsorshipDrawer: true },
  { href: "/user/owner/edit/account", label: "Mon compte", icon: User },
];

export function OwnerFooterNavigation() {
  const pathname = usePathname();
  const { toggleTab } = useLayoutSlideOverStore();

  return (
    <nav aria-label="Raccourcis propriétaire" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {FOOTER_LINKS.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        const tileClass = cn(
          "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm font-medium text-darkBlueDK transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
          isActive
            ? "border-darkBlueDK bg-slate-50"
            : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/70",
        );

        if (item.openSponsorshipDrawer) {
          return (
            <button
              key={item.href}
              type="button"
              onClick={() => toggleTab(LayoutSlideOverTabs.PROFILE, LayoutSlideOverSections.SPONSORSHIP)}
              className={tileClass}
            >
              <Icon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        }

        return (
          <Link key={item.href} href={item.href} className={tileClass}>
            <Icon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
