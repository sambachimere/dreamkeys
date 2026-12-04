import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PropertiesWithAllRelations, getPublicPropertyPhotosFromStorage } from "@/services/client/properties-service";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { HomeIcon, CreditCardIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";

export type TenantSearchPropertyDetailsProps = {
  property: PropertiesWithAllRelations;
};

export function TenantSearchPropertyDetails({ property }: TenantSearchPropertyDetailsProps) {
  const [propertyPhotos, setPropertyPhotos] = useState<PublicMediaFile[]>([]);
  const fallbackPhoto = useMemo(
    () => getFirstPropertyPhotoUrl(property.property_photos, "/logos/dreamkeys-map-pin-logo-with-bg.png"),
    [property.property_photos],
  );

  useEffect(() => {
    async function initPropertyPhotos() {
      const _propertyPhotos = await getPublicPropertyPhotosFromStorage(property.property_id);
      if (_propertyPhotos?.length) {
        setPropertyPhotos(_propertyPhotos);
      }
    }
    initPropertyPhotos();
  }, [property.property_id]);

  return (
    <div className="tenant-search-property-details grid grid-cols-1 items-center gap-0 sm:grid-cols-[minmax(0,18rem)_1fr] sm:gap-8">
      <Link
        href={`/user/owner/properties/${property.property_id}`}
        className="property-photo-container flex h-full w-full"
      >
        <img
          className="max-h-[225px] w-full rounded-xl object-cover sm:h-full sm:w-full sm:max-w-72"
          src={propertyPhotos?.[0]?.url || fallbackPhoto}
          alt={property.webpage_title || property.address}
        />
      </Link>

      <div className="property-info-container flex h-full flex-col items-start justify-start gap-4 py-4">
        <header>
          <Link href={`/appartements/${property.webpage_slug}`} className="hover:text-pinkDK">
            <p className="property-address text-lg font-semibold text-darkBlueDK">
              {property.webpage_title || property.address}
            </p>
          </Link>
          <p className="text-xs text-slate-500">{property.address}</p>
        </header>

        <div className="flex h-full flex-col justify-center gap-2 text-sm text-slate-700">
          <div className="flex items-center gap-4">
            <HomeIcon className="h-5 w-5 text-slate-400" />
            <p>
              {formatRoomShort(property.number_of_rooms)} · {formatFurnished(property.furnished)}
            </p>
          </div>

          <div className="flex items-start gap-4">
            <CreditCardIcon className="mt-0.5 h-5 w-5 text-slate-400" />
            <div>
              <p className="font-semibold text-darkBlueDK">{formatCurrency(property.rent)} / mois</p>
              {property.charges ? (
                <p className="text-xs text-slate-500">Dont {formatCurrency(property.charges)} de charges</p>
              ) : null}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ArrowsPointingOutIcon className="h-5 w-5 text-slate-400" />
            <p>{property.surface?.toLocaleString("fr-FR")} m²</p>
          </div>
        </div>

        <footer className="w-full">
          <Button asChild className="w-full rounded-full bg-darkBlueDK font-semibold text-white hover:bg-pinkDK sm:w-fit">
            <Link href={`/user/owner/properties/${property.property_id}`}>Voir mon logement</Link>
          </Button>
        </footer>
      </div>
    </div>
  );
}
