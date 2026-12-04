"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertCircle, Building2, FileText } from "lucide-react";

import { AdminPropertyDocumentStatus } from "@/components/views/properties/admin/admin-property-document-status";
import { AdminInfosStatusBadge } from "@/components/views/properties/admin/admin-infos-status-badge";
import { Button } from "@/components/ui/button";

import { PropertiesWithAllRelations, getPropertyMediaSrc } from "@/services/client/properties-service";
import { InfosStatus, getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import { formatCurrency, formatSurface } from "@/lib/formatters";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
};

export function AdminSmallPropertyCard({ property }: PropertyCardProps) {
  const [infosStatus, setInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });

  useEffect(() => {
    setInfosStatus(getPropertyInfosStatus(property));
  }, [property]);

  const floorLabel =
    property.floor ||
    (property.floor_nb === 0 ? "Rez-de-chaussée" : property.floor_nb ? `${property.floor_nb}e étage` : "");

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-5 shadow-surface">
      <div className="space-y-4">
        <div className="flex gap-4">
          <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl border border-stone-200/80 bg-[#F7F5F2]">
            {property.property_photos?.length ? (
              <img
                src={getPropertyMediaSrc(property.property_photos[0] as PropertyPhoto)}
                className="h-full w-full object-cover"
                alt={property.webpage_title || property.address}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center text-slate-400">
                <Building2 className="h-5 w-5" aria-hidden="true" />
                <span className="mt-1 text-[10px]">En cours</span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 tabular-nums">
              Réf. DK-{property.reference}
            </p>
            <p className="line-clamp-1 text-sm font-semibold text-darkBlueDK">
              {property.webpage_title || property.address}
            </p>
            <p className="truncate text-xs text-slate-500">{property.address}</p>
            <p className="text-xs font-medium tabular-nums text-darkBlueDK">
              {formatSurface(property.surface)} · {formatCurrency(property.rent)} / mois
              {floorLabel ? ` · ${floorLabel}` : ""}
            </p>
            <p className="truncate text-xs text-slate-500">
              Propriétaire :{" "}
              <span className="font-semibold text-darkBlueDK">
                {property.profiles?.first_name || ""} {property.profiles?.last_name || "—"}
              </span>
            </p>
          </div>
        </div>

        {!infosStatus.documents ? (
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Pièces ou informations complémentaires attendues</span>
          </div>
        ) : null}

        <div className="border-t border-stone-100 pt-3">
          <Link
            href={`/admin/dashboard/properties/${property.property_id}/documents`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-darkBlueDK underline decoration-stone-300 underline-offset-4 transition-colors hover:text-pinkDK"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voir le mandat et les documents</span>
          </Link>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-stone-100 pt-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-2.5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-darkBlueDK">Fiche du logement</p>
            <AdminInfosStatusBadge infosStatus={infosStatus} />
          </div>
          <Button
            asChild
            size="sm"
            className="h-9 w-full rounded-full bg-darkBlueDK text-xs font-semibold text-white hover:bg-pinkDK"
          >
            <Link href={`/admin/dashboard/properties/${property.property_id}`}>Gérer la fiche</Link>
          </Button>
        </div>

        <div className="flex flex-col justify-between">
          <AdminPropertyDocumentStatus property={property} />
        </div>
      </div>
    </div>
  );
}
