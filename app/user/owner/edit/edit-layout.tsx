"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const EDIT_TABS = [
  { href: "/user/owner/edit/payment-details", label: "RIB et offres" },
  { href: "/user/owner/edit/notifications", label: "Notifications" },
  { href: "/user/owner/edit/account", label: "Mon compte" },
];

export function EditLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-pinkDK">Paramètres</p>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK">Mes informations</h1>
      </div>

      <nav aria-label="Onglets des paramètres" className="mt-6 flex gap-1 border-b border-stone-200/80">
        {EDIT_TABS.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors",
                active
                  ? "border-darkBlueDK text-darkBlueDK"
                  : "border-transparent text-slate-500 hover:border-stone-300 hover:text-darkBlueDK",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="pt-4">{children}</div>
    </div>
  );
}
