"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function FinanceLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const financeRoutes = [
    {
      label: "Récapitulatif",
      href: "/user/owner/finances",
    },
    {
      label: "Virements reçus",
      href: "/user/owner/finances/received-transfers",
    },
    {
      label: "Prélèvements",
      href: "/user/owner/finances/levies",
    },
  ];

  return (
    <div className="p-4">
      <h1 className="text-lg font-semibold md:text-xl lg:text-2xl">Mes finances</h1>

      <div className="pt-4">
        <div className="flex border-b">
          {financeRoutes.map((route, idx) => (
            <Link
              href={route.href}
              className={cn(
                "border-b px-2 py-2 text-sm font-medium transition-colors duration-300 sm:px-4 sm:text-base",
                pathname === route.href ? "border-pinkDK text-pinkDK" : "border-transparent hover:border-gray-200",
              )}
            >
              {route.label}
            </Link>
          ))}
        </div>
        {children}
      </div>
    </div>
  );
}
