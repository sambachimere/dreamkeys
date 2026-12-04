"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, MapPin } from "lucide-react";

import { getPropertyMediaSrc, Properties } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { PropertiesSortBy } from "@/types/core/properties/properties-sort-by";
import { initI18n } from "@/i18n/i18n";
import { CustomSwiper } from "@/components/ui/custom/custom-swiper";
import { formatCurrency, formatFurnished, formatRoomLong, formatSurface } from "@/lib/formatters";

initI18n();

export type AppartementSearchProps = {
  children?: React.ReactNode;
  properties?: Properties["Row"][];
  isLoading?: boolean;
  onHoverProperty?: (propertyId: number | null) => void;
};

export function AppartmentList({ properties = [], isLoading = false, onHoverProperty }: AppartementSearchProps) {
  const [sortBy, setSortBy] = useState(PropertiesSortBy.PRICE_ASC);

  function _propertiesCompareFn(propertyA: Properties["Row"], propertyB: Properties["Row"]): number {
    switch (sortBy) {
      case PropertiesSortBy.PRICE_ASC:
        return propertyA.rent - propertyB.rent;
      case PropertiesSortBy.PRICE_DSC:
        return propertyB.rent - propertyA.rent;
      case PropertiesSortBy.SURFACE_ASC:
        return propertyA.surface - propertyB.surface;
      case PropertiesSortBy.SURFACE_DSC:
        return propertyB.surface - propertyA.surface;
      case PropertiesSortBy.PRICE_SURFACE_ASC:
        return propertyA.rent / propertyA.surface - propertyB.rent / propertyB.surface;
      case PropertiesSortBy.PRICE_SURFACE_DSC:
        return propertyB.rent / propertyB.surface - propertyA.rent / propertyA.surface;
      default:
        return propertyA.rent - propertyB.rent;
    }
  }

  return (
    <div className="h-full w-full overflow-y-auto bg-white px-5 py-6 sm:px-7">
      <header className="mb-6 flex flex-col items-start justify-between gap-3 border-b border-stone-100 pb-4 sm:flex-row sm:items-center">
        <div>
          {isLoading ? (
            <Skeleton className="h-6 w-44 rounded-lg" />
          ) : (
            <h1 className="tabular-nums whitespace-nowrap text-base font-semibold tracking-tight text-darkBlueDK sm:text-lg">
              {properties.length} {properties.length > 1 ? "logements sélectionnés" : "logement sélectionné"}
            </h1>
          )}
        </div>
        <div className="flex items-center gap-2.5 whitespace-nowrap text-sm text-slate-500">
          <span>Trier par</span>
          <Select
            value={sortBy}
            onValueChange={(value) => {
              setSortBy(value as PropertiesSortBy);
            }}
          >
            <SelectTrigger className="h-9 w-[185px] rounded-full border-stone-200 bg-white px-3.5 text-sm font-medium text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
              <SelectValue placeholder="Sélectionner un ordre" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value={PropertiesSortBy.PRICE_ASC}>Loyer croissant</SelectItem>
                <SelectItem value={PropertiesSortBy.PRICE_DSC}>Loyer décroissant</SelectItem>
                <SelectItem value={PropertiesSortBy.SURFACE_ASC}>Surface croissante</SelectItem>
                <SelectItem value={PropertiesSortBy.SURFACE_DSC}>Surface décroissante</SelectItem>
                <SelectItem value={PropertiesSortBy.PRICE_SURFACE_ASC}>Prix au m² croissant</SelectItem>
                <SelectItem value={PropertiesSortBy.PRICE_SURFACE_DSC}>Prix au m² décroissant</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </header>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="space-y-3">
              <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-3.5 w-3/5" />
                <Skeleton className="h-4 w-2/5" />
              </div>
            </div>
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-stone-200 bg-[#F7F5F2]/60 px-6 py-16 text-center">
          <MapPin className="h-8 w-8 text-slate-400" aria-hidden="true" />
          <h2 className="mt-3 font-serif text-xl font-medium text-darkBlueDK">Aucun logement dans cette zone</h2>
          <p className="mt-1.5 max-w-sm text-sm text-slate-500">
            Dézoomez la carte ou ajustez vos filtres pour découvrir nos biens à Paris, Lyon, Bordeaux, Nice, Nantes et
            Lille.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 pb-14 sm:grid-cols-2 lg:pb-6">
          {[...properties].sort(_propertiesCompareFn).map((property) => {
            const images = (property?.property_photos || []).map((media: PropertyMedia) => getPropertyMediaSrc(media));
            const cityLabel = (property.address || "").split(",").pop()?.trim() || property.address;
            const detailHref = `/appartements/${property.webpage_slug}`;
            const hasVirtualVisit = (property.property_virtual_visits?.length ?? 0) > 0;

            return (
              <article
                key={property.property_id}
                onMouseEnter={() => onHoverProperty?.(property.property_id)}
                onMouseLeave={() => onHoverProperty?.(null)}
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100">
                  <CustomSwiper
                    className="aspect-[4/3] h-full w-full"
                    imagesPath={images}
                    alt={property.webpage_title || property.address}
                    href={detailHref}
                  />
                  <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-1.5">
                    <Badge className="rounded-full border-0 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-darkBlueDK shadow-sm backdrop-blur-sm hover:bg-white">
                      {property.is_rented ? "Loué" : formatFurnished(property.furnished)}
                    </Badge>
                    {hasVirtualVisit ? (
                      <Badge className="inline-flex items-center gap-1 rounded-full border-0 bg-darkBlueDK/85 px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm hover:bg-darkBlueDK">
                        <Compass className="h-3 w-3" aria-hidden="true" />
                        <span>360°</span>
                      </Badge>
                    ) : null}
                  </div>
                </div>

                <Link
                  href={detailHref}
                  className="mt-3 flex flex-1 flex-col justify-between gap-1.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK focus-visible:ring-offset-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                      <span className="truncate">{cityLabel}</span>
                      <span className="shrink-0 tabular-nums">
                        {formatRoomLong(property.number_of_rooms)} · {formatSurface(property.surface)}
                        {property.floor_nb !== null
                          ? ` · ${property.floor_nb === 0 ? "RDC" : `${property.floor_nb}e`}`
                          : ""}
                      </span>
                    </div>

                    <h2 className="line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-darkBlueDK transition-colors group-hover:text-pinkDK">
                      {property.webpage_title || property.address}
                    </h2>

                    <p className="truncate text-xs text-slate-500">{property.address}</p>
                  </div>

                  <p className="pt-1 text-[15px] font-bold tabular-nums text-darkBlueDK">
                    {formatCurrency(property.rent)}
                    <span className="text-xs font-normal text-slate-500"> / mois HC</span>
                    {property.charges ? (
                      <span className="ml-1.5 text-xs font-normal text-slate-400">
                        (+ {formatCurrency(property.charges)} ch.)
                      </span>
                    ) : null}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
