'use client';

import Image from 'next/image';
import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MapPin } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getPublicPropertyPhotosFromStorage } from '@/services/client/properties-service';
import {
  formatCurrency,
  formatFurnished,
  formatRoomLong,
  getFirstPropertyPhotoUrl,
} from '@/lib/formatters';

export function PropertyWithManagerCard({ property }) {
  const fallbackPhoto = useMemo(
    () => getFirstPropertyPhotoUrl(property?.property_photos),
    [property?.property_photos],
  );

  const { data: fetchedPropertyPhotos } = useQuery({
    queryKey: ['ownerPropertyCardPhotos', property?.property_id],
    queryFn: () => getPublicPropertyPhotosFromStorage(property?.property_id),
    enabled: Boolean(property?.property_id),
    initialData: [],
  });

  const coverImageUrl = fetchedPropertyPhotos?.[0]?.url || fallbackPhoto;

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          alt={property.webpage_title || property.address}
          src={coverImageUrl}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge
            className={
              property.is_rented
                ? 'rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-white hover:bg-emerald-600'
                : 'rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-darkBlueDK shadow-sm hover:bg-white'
            }
          >
            {property.is_rented ? 'Loué' : 'En recherche'}
          </Badge>
        </div>
      </div>

      <CardContent className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4">
        <div className="min-w-0 space-y-1.5">
          <p className="flex w-full min-w-0 items-center gap-1.5 text-xs font-medium text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-pinkDK" aria-hidden="true" />
            <span className="min-w-0 truncate">{property.address}</span>
          </p>
          <p className="truncate text-xs font-medium text-slate-600 tabular-nums">
            {formatRoomLong(property.number_of_rooms)} · {property.surface}&nbsp;m² · {formatFurnished(property.furnished)}
          </p>
        </div>

        <div className="flex items-baseline justify-between gap-2 border-t border-slate-100 pt-2.5 tabular-nums">
          <span className="text-lg font-bold tracking-tight text-emerald-700">
            {formatCurrency(property.rent)}
            <span className="text-xs font-normal text-slate-500"> / mois</span>
          </span>
          {property.charges ? (
            <span className="shrink-0 text-xs text-slate-400">+{formatCurrency(property.charges)} ch.</span>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
