"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const FINANCE_ROUTES = [
  { label: "Récapitulatif", href: "/user/owner/finances" },
  { label: "Virements reçus", href: "/user/owner/finances/received-transfers" },
  { label: "Prélèvements", href: "/user/owner/finances/levies" },
];

export function FinanceLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Mes finances</h1>
        <p className="text-sm text-slate-500">
          Suivez vos loyers encaissés, vos prélèvements et la rentabilité mensuelle de votre patrimoine.
        </p>
      </header>

      <nav aria-label="Navigation financière" className="flex overflow-x-auto border-b border-slate-200">
        {FINANCE_ROUTES.map((route) => {
          const active = pathname === route.href;
          return (
            <Link
              key={route.href}
              href={route.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "border-darkBlueDK text-darkBlueDK"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-darkBlueDK",
              )}
            >
              {route.label}
            </Link>
          );
        })}
      </nav>

      <div>{children}</div>
    </div>
  );
}
