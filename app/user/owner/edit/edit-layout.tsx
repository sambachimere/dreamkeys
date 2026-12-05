"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const EDIT_TABS = [
  { href: "/user/owner/edit/account", label: "Mon compte" },
  { href: "/user/owner/edit/payment-details", label: "RIB et offres" },
  { href: "/user/owner/edit/notifications", label: "Notifications" },
];

export function EditLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Paramètres</h1>
        <p className="text-sm text-slate-500">Gérez vos coordonnées, votre IBAN de versement et vos préférences.</p>
      </header>

      <nav aria-label="Onglets des paramètres" className="mt-6 flex overflow-x-auto border-b border-slate-200">
        {EDIT_TABS.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "border-darkBlueDK text-darkBlueDK"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-darkBlueDK",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="pt-6">{children}</div>
    </div>
  );
}
