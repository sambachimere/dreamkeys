import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Properties,
  getFeaturedProperties,
  getPublicPropertyPhotosFromStorage,
} from "@/services/client/properties-service";
import { PropertyLiveVistorCount } from "@/components/views/appartments/appartment-details/property-live-vistor-count";
import {
  formatCurrency,
  formatFurnished,
  formatRoomLong,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";

export type SpotlightPropertiesProps = {
  featuredProperties: Properties["Row"][];
};

export function SpotlightProperties({ featuredProperties }: SpotlightPropertiesProps) {
  const { isLoading, data: fetchedFeaturedProperties } = useQuery({
    queryKey: ["featuredProperties"],
    queryFn: getFeaturedProperties,
    initialData: featuredProperties,
    staleTime: 0,
  });

  if (isLoading || !fetchedFeaturedProperties?.length) {
    return null;
  }

  return (
    <section className="bg-slate-50/80 px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-pinkDK">Sélection en France</p>
            <h2 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl md:text-4xl">
              Nos logements à la une
            </h2>
          </div>
          <Button
            asChild
            variant="outline"
            className="rounded-full border-slate-200 bg-white px-5 font-semibold text-darkBlueDK shadow-surface hover:bg-slate-100"
          >
            <Link href="/appartements" className="inline-flex items-center gap-2">
              <span>Voir tous les logements</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fetchedFeaturedProperties.map((fetchedFeaturedProperty) => (
            <Link
              href={`/appartements/${fetchedFeaturedProperty.webpage_slug}`}
              key={fetchedFeaturedProperty.property_id}
              className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK focus-visible:ring-offset-2"
            >
              <SpotlightProperty property={fetchedFeaturedProperty} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

type SpotlightPropertyProps = {
  property: Properties["Row"];
};

function SpotlightProperty({ property }: SpotlightPropertyProps) {
  const fallbackPhoto = useMemo(
    () => getFirstPropertyPhotoUrl(property.property_photos),
    [property.property_photos],
  );

  const { data: fetchedSpotlightPropertyFilePhotos } = useQuery({
    queryKey: ["spotlightPropertyFilePhotos", property.property_id],
    queryFn: () => getPublicPropertyPhotosFromStorage(property?.property_id),
    initialData: [],
  });

  const coverImageUrl = useMemo(() => {
    return fetchedSpotlightPropertyFilePhotos?.[0]?.url || fallbackPhoto;
  }, [fetchedSpotlightPropertyFilePhotos, fallbackPhoto]);

  const cityLabel = useMemo(() => {
    const parts = (property.address || "").split(",");
    return parts[parts.length - 1]?.trim() || property.address;
  }, [property.address]);

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-surface transition-[transform,box-shadow] duration-200 group-hover:-translate-y-1 group-hover:shadow-elevated">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          alt={property.webpage_title || property.address}
          src={coverImageUrl}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          priority
        />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <Badge className="rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-semibold text-darkBlueDK shadow-sm hover:bg-white">
            {property.is_rented ? "Loué" : "À la une"}
          </Badge>
          <Badge
            variant="secondary"
            className="rounded-full bg-darkBlueDK/85 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-darkBlueDK/85"
          >
            {formatFurnished(property.furnished)}
          </Badge>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span className="inline-flex min-w-0 items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-pinkDK" aria-hidden="true" />
              <span className="truncate">{cityLabel}</span>
            </span>
            <span className="shrink-0 tabular-nums">
              {formatRoomLong(property.number_of_rooms)} · {formatSurface(property.surface)}
            </span>
          </div>

          <h3 className="line-clamp-2 text-base font-bold leading-snug text-darkBlueDK transition-colors group-hover:text-pinkDK">
            {property.webpage_title || property.address}
          </h3>
        </div>

        <div className="flex items-end justify-between border-t border-slate-100 pt-3">
          <div>
            <p className="text-xl font-bold tracking-tight tabular-nums text-darkBlueDK">
              {formatCurrency(property.rent)}
              <span className="text-xs font-normal text-slate-500"> / mois HC</span>
            </p>
            {property.charges ? (
              <p className="text-xs tabular-nums text-slate-500">+ {formatCurrency(property.charges)} de charges</p>
            ) : null}
          </div>
          <PropertyLiveVistorCount
            property={property}
            className="px-0 text-xs tabular-nums"
            suffixMessage="en ligne"
            suffixMessageClassName="font-medium text-slate-500"
            countClassName="font-semibold text-pinkDK"
          />
        </div>
      </CardContent>
    </Card>
  );
}
