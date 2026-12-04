"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Settings } from "lucide-react";

import { formatCurrency, formatFurnished, formatRoomShort, formatSurface } from "@/lib/formatters";
import { cn } from "@/lib/utils";

export const PropertyLayout = ({ children, properties, property }) => {
  const pathname = usePathname();
  const numberOfProperties = properties?.length ?? 0;
  const propertyId = property?.property_id;

  if (!property || !propertyId) {
    return null;
  }

  const tabs = [
    { href: `/user/owner/properties/${propertyId}`, label: "Général" },
    { href: `/user/owner/properties/${propertyId}/supporting-documents`, label: "Justificatifs" },
    { href: `/user/owner/properties/${propertyId}/finances`, label: "Finances" },
    { href: `/user/owner/properties/${propertyId}/documents`, label: "Documents" },
  ];

  return (
    <div className="w-full p-4 text-darkBlueDK sm:p-6">
      <div className="flex w-full flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Détails de ma propriété
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {numberOfProperties > 1 && (
              <>
                <Link
                  href="/user/owner/properties"
                  className="text-base font-medium text-slate-500 transition-colors hover:text-darkBlueDK sm:text-lg"
                >
                  Tous mes biens
                </Link>
                <ChevronRight className="h-5 w-5 text-slate-400" aria-hidden="true" />
              </>
            )}
            <h1 className="font-serif text-xl font-medium tracking-tight text-darkBlueDK sm:text-2xl lg:text-3xl">
              {property.address}
            </h1>
          </div>
          <p className="text-sm text-slate-600 tabular-nums sm:text-base">
            {formatSurface(property.surface)} · {formatRoomShort(property.number_of_rooms)} ·{" "}
            {formatFurnished(property.furnished)} · {formatCurrency(property.rent)} / mois
          </p>
        </div>

        {!property.published && (
          <div className="hidden items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-slate-600 md:flex">
            <Settings className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
            <p className="text-xs font-medium leading-snug">
              Annonce en cours de création
              <br />
              par DreamKeys
            </p>
          </div>
        )}
      </div>

      <nav aria-label="Navigation du bien" className="my-6 flex overflow-x-auto border-b border-slate-200">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors sm:px-5",
                isActive
                  ? "border-pinkDK text-pinkDK"
                  : "border-transparent text-slate-600 hover:border-slate-300 hover:text-darkBlueDK",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      {children}
    </div>
  );
};
