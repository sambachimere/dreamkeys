"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { classNames } from "@/lib/classNames";

export function EditLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="m-4">
      <div className="text-3xl mb-4">Préférences</div>

      <div className="pt-4">
        <div className="">
          <div className="flex border-b">
            <Link
              href="/user/owner/edit/payment-details"
              className={classNames(
                "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
                pathname === "/user/owner/edit/payment-details"
                  ? "border-greenDK text-greenDK"
                  : "border-transparent hover:border-gray-200"
              )}
            >
              RIB et offres
            </Link>
            <Link
              href="/user/owner/edit/notifications"
              className={classNames(
                "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
                pathname === "/user/owner/edit/notifications"
                  ? "border-greenDK text-greenDK"
                  : "border-transparent hover:border-gray-200"
              )}
            >
              Notifications
            </Link>
            <Link
              href="/user/owner/edit/account"
              className={classNames(
                "text-sm sm:text-lg py-2 px-2 sm:px-4 border-b transition-colors duration-300",
                pathname === "/user/owner/edit/account"
                  ? "border-greenDK text-greenDK"
                  : "border-transparent hover:border-gray-200"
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
