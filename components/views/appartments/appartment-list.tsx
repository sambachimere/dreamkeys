"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";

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
import { PropertiesSortBy } from "@/types/core/properties/properties-sort-by";
import { initI18n } from "@/i18n/i18n";
import { CustomSwiper } from "@/components/ui/custom/custom-swiper";
import {
  formatCurrency,
  formatFurnished,
  formatRoomLong,
  formatSurface,
} from "@/lib/formatters";

initI18n();

export type AppartementSearchProps = {
  children?: React.ReactNode;
  properties?: Properties["Row"][];
  isLoading?: boolean;
};

export function AppartmentList({ properties = [], isLoading = false }: AppartementSearchProps) {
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
    <div className="h-full w-full overflow-y-auto bg-white p-4 sm:p-5">
      <header className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          {isLoading ? (
            <Skeleton className="h-6 w-44 rounded-lg" />
          ) : (
            <h1 className="tabular-nums whitespace-nowrap text-lg font-bold tracking-tight text-darkBlueDK">
              {properties.length} {properties.length > 1 ? "logements disponibles" : "logement disponible"}
            </h1>
          )}
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap text-sm text-slate-600">
          <span>Trier par :</span>
          <Select
            value={sortBy}
            onValueChange={(value) => {
              setSortBy(value as PropertiesSortBy);
            }}
          >
            <SelectTrigger className="h-9 w-[190px] rounded-lg border-slate-200 bg-white text-sm">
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-surface">
              <Skeleton className="aspect-[5/3] w-full rounded-none" />
              <div className="space-y-2.5 p-3.5">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-2/5" />
                <Skeleton className="h-3 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      ) : properties.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-16 text-center">
          <MapPin className="h-8 w-8 text-slate-400" />
          <h2 className="mt-3 text-base font-semibold text-darkBlueDK">Aucun logement dans cette zone</h2>
          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Dézoomez la carte ou ajustez vos filtres pour découvrir nos biens disponibles à Paris, Lyon, Bordeaux, Nice
            et Nantes.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[...properties].sort(_propertiesCompareFn).map((property) => {
            const images = (property?.property_photos || []).map((media: PropertyMedia) => getPropertyMediaSrc(media));
            return (
              <article
                key={property.property_id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-elevated"
              >
                <div className="aspect-[5/3] w-full overflow-hidden bg-slate-100">
                  <CustomSwiper className="aspect-[5/3] h-full w-full" imagesPath={images} />
                </div>

                <Link
                  href={`/appartements/${property.webpage_slug}`}
                  className="flex flex-1 flex-col justify-between gap-2.5 p-3.5"
                >
                  <div className="space-y-1">
                    <h2 className="line-clamp-2 text-sm font-bold leading-snug text-darkBlueDK transition-colors group-hover:text-pinkDK">
                      {property.webpage_title || property.address}
                    </h2>
                    <p className="truncate text-xs text-slate-500">{property.address}</p>
                  </div>

                  <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                    <p className="tabular-nums text-sm font-bold text-pinkDK">
                      {formatCurrency(property.rent)}
                      <span className="font-normal text-slate-500"> / mois</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      <span className="text-darkBlueDK">{formatSurface(property.surface)}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600">
                      <span className="whitespace-nowrap">{formatRoomLong(property.number_of_rooms)}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
                      <span className="whitespace-nowrap">{formatFurnished(property.furnished)}</span>
                      {property.floor_nb !== null && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-slate-300" aria-hidden="true" />
                          <span className="whitespace-nowrap">
                            {property.floor_nb === 0 ? "RDC" : `${property.floor_nb}e\u00A0étage`}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
