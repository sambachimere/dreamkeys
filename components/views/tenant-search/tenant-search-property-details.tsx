"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Home, Maximize2, Wallet } from "lucide-react";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { Button } from "@/components/ui/button";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";

export type TenantSearchPropertyDetailsProps = {
  property: PropertiesWithAllRelations;
};

export function TenantSearchPropertyDetails({ property }: TenantSearchPropertyDetailsProps) {
  const coverUrl = useMemo(
    () => getFirstPropertyPhotoUrl(property.property_photos, "/logos/dreamkeys-map-pin-logo-with-bg.png"),
    [property.property_photos],
  );

  return (
    <div className="flex flex-col gap-5 sm:flex-row">
      <Link
        href={`/user/owner/properties/${property.property_id}`}
        className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:aspect-auto sm:h-44 sm:w-60"
      >
        <img
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          src={coverUrl}
          alt={property.webpage_title || property.address}
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
        <div className="space-y-2">
          <div>
            <Link
              href={`/user/owner/properties/${property.property_id}`}
              className="text-base font-semibold text-darkBlueDK transition-colors hover:text-pinkDK"
            >
              {property.webpage_title || property.address}
            </Link>
            <p className="text-xs text-slate-500">{property.address}</p>
          </div>

          <div className="space-y-1.5 text-sm text-slate-600">
            <p className="flex items-center gap-2">
              <Home className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <span>
                {formatRoomShort(property.number_of_rooms)} · {formatFurnished(property.furnished)}
              </span>
            </p>
            <p className="flex items-center gap-2 tabular-nums">
              <Wallet className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <span>
                <span className="font-semibold text-darkBlueDK">{formatCurrency(property.rent)}</span> / mois HC
                {property.charges ? (
                  <span className="text-xs text-slate-500"> (dont {formatCurrency(property.charges)} de charges)</span>
                ) : null}
              </span>
            </p>
            <p className="flex items-center gap-2 tabular-nums">
              <Maximize2 className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              <span>{formatSurface(property.surface)}</span>
            </p>
          </div>
        </div>

        <div>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="h-9 rounded-lg border-slate-200 bg-white px-4 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
          >
            <Link href={`/user/owner/properties/${property.property_id}`}>Voir le logement</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
