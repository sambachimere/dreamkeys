import { useEffect, useState } from "react";
import Link from "next/link";
import { PropertiesWithAllRelations, getPublicPropertyPhotosFromStorage } from "@/services/client/properties-service";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { HomeIcon, CreditCardIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";

export type TenantSearchPropertyDetailsProps = {
  property: PropertiesWithAllRelations;
};
export function TenantSearchPropertyDetails({ property }: TenantSearchPropertyDetailsProps) {
  const [propertyPhotos, setPropertyPhotos] = useState<PublicMediaFile[]>([]);

  useEffect(() => {
    async function initPropertyPhotos() {
      const _propertyPhotos = await getPublicPropertyPhotosFromStorage(property.property_id);
      setPropertyPhotos(_propertyPhotos);
    }
    initPropertyPhotos();
  }, [property.property_photos]);

  return (
    <div className="tenant-search-property-details grid grid-cols-1 items-center gap-0 sm:grid-cols-[minmax(0,18rem)_1fr] sm:gap-8">
      <Link
        href={`/user/owner/properties/${property.property_id}`}
        className="property-photo-container flex h-full w-full"
      >
        <img
          className="max-h-[225px] w-full rounded-xl object-cover sm:h-full sm:w-full sm:max-w-72"
          src={propertyPhotos?.[0]?.url || "/logos/dreamkeys-map-pin-logo-with-bg.png"}
          alt={property.webpage_title}
        />
      </Link>

      <div className="property-info-container flex h-full flex-col items-start justify-start gap-4 py-4">
        <header className="">
          <Link href={`/appartements/${property.webpage_slug}`}>
            <p className="property-address text-lg font-semibold">{property.address}</p>
          </Link>
          {/* <p className="property-address text-lg font-semibold">{property.webpage_title || property.address}</p> */}
        </header>

        <div className="flex h-full flex-col justify-center gap-2 text-sm">
          <div className="flex items-center gap-6">
            <HomeIcon className="w-5" />
            <p className="text-md">
              T{property.number_of_rooms} - {property.furnished}
            </p>
          </div>

          <div className="flex items-start gap-6">
            <CreditCardIcon className="mt-1 w-5" />
            <div>
              <p className="text-md">{property.rent}€/mois</p>
              <p className="text-sm text-[#A8A8A8]">Dont {property.charges}€ de charges</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <ArrowsPointingOutIcon className="w-5" />
            <p className="text-md">{property.surface?.toLocaleString("fr")} m²</p>
          </div>
        </div>

        <footer className="w-full">
          <Link href={`/user/owner/properties/${property.property_id}`}>
            <Button className="w-full bg-blackDK font-bold text-white hover:bg-pinkDK sm:w-fit">
              Voir mon logement
            </Button>
          </Link>
        </footer>
      </div>
    </div>
  );
}
