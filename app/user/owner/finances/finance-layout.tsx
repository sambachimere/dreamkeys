"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { classNames } from "@/lib/classNames";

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
    <div className="m-4">
      <div className="mb-4 text-3xl">Mes finances</div>

      <div className="pt-4">
        <div className="flex border-b">
          {financeRoutes.map((route, idx) => (
            <Link
              href={route.href}
              className={classNames(
                "border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg",
                pathname === route.href ? "border-greenDK text-greenDK" : "border-transparent hover:border-gray-200",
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
