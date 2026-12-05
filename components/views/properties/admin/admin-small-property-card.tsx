"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Building2, FileText } from "lucide-react";

import { AdminPropertyDocumentStatus } from "@/components/views/properties/admin/admin-property-document-status";
import { Button } from "@/components/ui/button";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import { formatCurrency, formatSurface, getFirstPropertyPhotoUrl } from "@/lib/formatters";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
};

export function AdminSmallPropertyCard({ property }: PropertyCardProps) {
  const infosStatus = useMemo(() => getPropertyInfosStatus(property), [property]);
  const coverUrl = useMemo(() => getFirstPropertyPhotoUrl(property.property_photos), [property.property_photos]);

  const floorLabel =
    property.floor ||
    (property.floor_nb === 0 ? "Rez-de-chaussée" : property.floor_nb ? `${property.floor_nb}e étage` : "");

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200/80 bg-white p-5 shadow-surface">
      <div className="space-y-4">
        <div className="flex gap-4">
          <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg border border-slate-200/80 bg-slate-100">
            {property.property_photos?.length ? (
              <img
                src={coverUrl}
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
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium tabular-nums text-slate-400">Réf. DK-{property.reference}</p>
              <span
                className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium ${
                  property.is_rented ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"
                }`}
              >
                {property.is_rented ? "Loué" : "Disponible"}
              </span>
            </div>
            <p className="line-clamp-1 text-sm font-semibold text-darkBlueDK" title={property.webpage_title || property.address}>
              {property.webpage_title || property.address}
            </p>
            <p className="truncate text-xs text-slate-500">{property.address}</p>
            <p className="text-xs font-medium tabular-nums text-darkBlueDK">
              {formatSurface(property.surface)} · {formatCurrency(property.rent)} / mois
              {floorLabel ? ` · ${floorLabel}` : ""}
            </p>
            <p className="truncate text-xs text-slate-500">
              Propriétaire&nbsp;:{" "}
              <span className="font-medium text-darkBlueDK">
                {property.profiles?.first_name || ""} {property.profiles?.last_name || "—"}
              </span>
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-3">
          <Link
            href={`/admin/dashboard/properties/${property.property_id}/documents`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-darkBlueDK"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voir le mandat et les documents</span>
          </Link>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">Fiche du logement</p>
              <span
                className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium ${
                  infosStatus.documents && infosStatus.medias
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {infosStatus.documents && infosStatus.medias ? "Complète" : "À compléter"}
              </span>
            </div>
          </div>
          <Button
            asChild
            size="sm"
            className="h-9 w-full rounded-lg bg-darkBlueDK text-xs font-medium text-white hover:bg-darkBlueDK/90"
          >
            <Link href={`/admin/dashboard/properties/${property.property_id}`}>Gérer la fiche</Link>
          </Button>
        </div>

        <div className="flex flex-col justify-between">
          <AdminPropertyDocumentStatus property={property} />
        </div>
      </div>
    </article>
  );
}
