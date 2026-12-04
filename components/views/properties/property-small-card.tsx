import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Properties, getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import {
  formatCurrency,
  formatFurnished,
  formatRoomLong,
  formatSurface,
} from "@/lib/formatters";

const COVER_IMAGE_URL = "/logos/dreamkeys-map-pin-logo-with-bg.png";

export type PropertySmallCardProps = {
  property: Properties["Row"];
  children?: React.ReactNode;
};

export function PropertySmallCard({ property, children }: PropertySmallCardProps) {
  const imageSrc = getPropertyMediaSrc(property.property_photos?.[0] as PropertyPhoto) || COVER_IMAGE_URL;

  return (
    <Link
      href={`/appartements/${property.webpage_slug}`}
      className="group block w-[290px] rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK focus-visible:ring-offset-2"
    >
      <Card className="relative overflow-hidden rounded-2xl border-slate-200/90 bg-white shadow-surface transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-elevated">
        {children}

        <div className="relative aspect-[3/2] w-full overflow-hidden bg-slate-100">
          <Image
            alt={property.webpage_title || property.address}
            src={imageSrc}
            fill
            sizes="290px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <Badge className="absolute left-3 top-3 rounded-full bg-darkBlueDK/85 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-darkBlueDK/85">
            {formatFurnished(property.furnished)}
          </Badge>
        </div>

        <div className="space-y-2 p-4">
          <div className="flex items-center justify-between gap-2 text-xs font-medium tabular-nums text-slate-500">
            <span>{formatRoomLong(property.number_of_rooms)}</span>
            <span>{formatSurface(property.surface)}</span>
          </div>

          <p className="inline-flex w-full items-center gap-1.5 text-sm font-semibold text-darkBlueDK">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-pinkDK" aria-hidden="true" />
            <span className="truncate">{property.address}</span>
          </p>

          <p className="pt-1 text-lg font-bold tracking-tight tabular-nums text-darkBlueDK">
            {formatCurrency((property.rent || 0) + (property.charges || 0))}
            <span className="text-xs font-normal text-slate-500"> / mois CC</span>
          </p>
        </div>
      </Card>
    </Link>
  );
}
