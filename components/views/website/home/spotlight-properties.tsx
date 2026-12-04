import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Properties,
  getFeaturedProperties,
  getPublicPropertyPhotosFromStorage,
} from "@/services/client/properties-service";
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
    <section className="bg-[#F7F5F2] px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">
              Collection résidentielle
            </p>
            <h2 className="font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
              Nos logements à la une
            </h2>
          </div>
          <Button
            asChild
            variant="outline"
            className="h-10 rounded-full border-stone-300 bg-white px-5 text-sm font-medium text-darkBlueDK shadow-surface transition-colors hover:border-darkBlueDK hover:bg-darkBlueDK hover:text-white"
          >
            <Link href="/appartements" className="inline-flex items-center gap-2">
              <span>Explorer toute la sélection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {fetchedFeaturedProperties.slice(0, 6).map((fetchedFeaturedProperty) => (
            <Link
              href={`/appartements/${fetchedFeaturedProperty.webpage_slug}`}
              key={fetchedFeaturedProperty.property_id}
              className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F5F2]"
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

  const hasVirtualVisit = (property.property_virtual_visits?.length ?? 0) > 0;

  return (
    <article className="flex h-full flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-200/70">
        <Image
          alt={property.webpage_title || property.address}
          src={coverImageUrl}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          priority
        />
        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <Badge className="rounded-full border-0 bg-white/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-darkBlueDK shadow-sm backdrop-blur-sm hover:bg-white">
            {property.is_rented ? "Loué" : formatFurnished(property.furnished)}
          </Badge>
          {hasVirtualVisit ? (
            <Badge className="inline-flex items-center gap-1 rounded-full border-0 bg-darkBlueDK/85 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-sm hover:bg-darkBlueDK">
              <Compass className="h-3 w-3" aria-hidden="true" />
              <span>360°</span>
            </Badge>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between gap-2.5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span className="inline-flex min-w-0 items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-pinkDK" aria-hidden="true" />
              <span className="truncate">{cityLabel}</span>
            </span>
            <span className="shrink-0 tabular-nums">
              {formatRoomLong(property.number_of_rooms)} · {formatSurface(property.surface)}
            </span>
          </div>

          <h3 className="line-clamp-2 min-h-[2.65rem] text-base font-semibold leading-snug tracking-tight text-darkBlueDK transition-colors group-hover:text-pinkDK">
            {property.webpage_title || property.address}
          </h3>
        </div>

        <div className="flex items-baseline justify-between pt-0.5 tabular-nums">
          <p className="text-base font-bold text-darkBlueDK">
            {formatCurrency(property.rent)}
            <span className="text-xs font-normal text-slate-500"> / mois HC</span>
          </p>
          {property.charges ? (
            <span className="text-xs text-slate-500">+ {formatCurrency(property.charges)} charges</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
