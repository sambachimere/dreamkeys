"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function EditLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="m-4">
      <div className="mb-4 text-3xl text-black">Mes informations</div>

      <div className="pt-4">
        <div className="">
          <div className="flex border-b">
            <Link
              href="/user/owner/edit/payment-details"
              className={cn(
                "border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg",
                pathname === "/user/owner/edit/payment-details"
                  ? "border-greenDK text-greenDK"
                  : "border-transparent hover:border-gray-200",
              )}
            >
              RIB et offres
            </Link>
            {/* TODO */}
            {/* <Link
              href="/user/owner/edit/notifications"
              className={cn(
                "border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg",
                pathname === "/user/owner/edit/notifications"
                  ? "border-greenDK text-greenDK"
                  : "border-transparent hover:border-gray-200",
              )}
            >
              Notifications
            </Link> */}
            <Link
              href="/user/owner/edit/account"
              className={cn(
                "border-b px-2 py-2 text-sm transition-colors duration-300 sm:px-4 sm:text-lg",
                pathname === "/user/owner/edit/account"
                  ? "border-greenDK text-greenDK"
                  : "border-transparent hover:border-gray-200",
              )}
            >
              Mon compte
            </Link>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
