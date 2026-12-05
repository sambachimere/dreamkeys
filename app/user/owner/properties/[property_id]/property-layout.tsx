"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";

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
    <div className="mx-auto max-w-7xl px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          {numberOfProperties > 1 ? (
            <Link
              href="/user/owner/properties"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-darkBlueDK"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tous mes logements</span>
            </Link>
          ) : null}

          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">{property.address}</h1>

          <p className="text-sm text-slate-500 tabular-nums">
            {formatRoomShort(property.number_of_rooms)} · {formatSurface(property.surface)} ·{" "}
            {formatFurnished(property.furnished)} · {formatCurrency(property.rent)} / mois HC
          </p>
        </div>

        <div className="flex items-center gap-2">
          {property.published && property.webpage_slug ? (
            <Link
              href={`/appartements/${property.webpage_slug}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-darkBlueDK transition-colors hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Voir l&apos;annonce</span>
            </Link>
          ) : (
            <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
              Annonce en préparation
            </span>
          )}
        </div>
      </div>

      <nav aria-label="Navigation du bien" className="my-6 flex overflow-x-auto border-b border-slate-200">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "border-darkBlueDK text-darkBlueDK"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-darkBlueDK",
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
