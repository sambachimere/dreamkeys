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
      <div className="text-3xl mb-4">Mes finances</div>

      <div className="pt-4">
        <div className="flex border-b">
          {financeRoutes.map((route, idx) => (
            <Link
              href={route.href}
              className={classNames(
                "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
                pathname === route.href ? "border-greenDK text-greenDK" : "border-transparent hover:border-gray-200"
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
