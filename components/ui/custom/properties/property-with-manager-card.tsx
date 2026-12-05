"use client";

import Image from "next/image";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { Card, CardContent } from "@/components/ui/card";
import { getPublicPropertyPhotosFromStorage } from "@/services/client/properties-service";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";
import { cn } from "@/lib/utils";

export function PropertyWithManagerCard({ property }) {
  const fallbackPhoto = useMemo(
    () => getFirstPropertyPhotoUrl(property?.property_photos),
    [property?.property_photos],
  );

  const { data: fetchedPropertyPhotos } = useQuery({
    queryKey: ["ownerPropertyCardPhotos", property?.property_id],
    queryFn: () => getPublicPropertyPhotosFromStorage(property?.property_id),
    enabled: Boolean(property?.property_id),
    initialData: [],
  });

  const coverImageUrl = fetchedPropertyPhotos?.[0]?.url || fallbackPhoto;
  const addressParts = (property?.address || "").split(",");
  const streetLine = addressParts[0]?.trim() || property?.address || "";
  const cityLine = addressParts.slice(1).join(",").trim();

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-xl border-slate-200/80 bg-white shadow-surface transition-[border-color,box-shadow] duration-200 hover:border-slate-300 hover:shadow-elevated">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          alt={property.webpage_title || property.address}
          src={coverImageUrl}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3">
          <span
            className={cn(
              "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium shadow-sm",
              property.is_rented ? "bg-emerald-700 text-white" : "bg-white/95 text-darkBlueDK",
            )}
          >
            {property.is_rented ? "Loué" : "En recherche"}
          </span>
        </div>
      </div>

      <CardContent className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4">
        <div className="min-w-0 space-y-1">
          <p className="line-clamp-1 text-sm font-semibold text-darkBlueDK" title={property.address}>
            {cityLine || streetLine}
          </p>
          {cityLine ? (
            <p className="line-clamp-1 text-xs text-slate-500" title={property.address}>
              {streetLine}
            </p>
          ) : null}
          <p className="pt-0.5 text-xs text-slate-500 tabular-nums">
            {formatRoomShort(property.number_of_rooms)} · {property.surface}&nbsp;m² · {formatFurnished(property.furnished)}
          </p>
        </div>

        <div className="flex items-baseline justify-between gap-2 border-t border-slate-100 pt-2.5 tabular-nums">
          <span className="text-base font-semibold tracking-tight text-darkBlueDK">
            {formatCurrency(property.rent)}
            <span className="text-xs font-normal text-slate-500">&nbsp;/ mois</span>
          </span>
          {property.charges ? (
            <span className="shrink-0 text-xs text-slate-400">+{formatCurrency(property.charges)} ch.</span>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
