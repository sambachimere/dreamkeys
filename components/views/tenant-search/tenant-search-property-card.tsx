import { useState, useEffect, useMemo, use } from "react";
import { Button } from "@/components/ui/button";
import { PropertiesWithAllRelations, getPublicPropertyPhotosFromStorage } from "@/services/client/properties-service";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { differenceInMonths, format } from "date-fns";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getApplicationsStatusesCountMap } from "@/lib/applications/applications-utils";
import { HomeIcon, CreditCardIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";

type TenantSearchPropertyCardProps = {
  property: PropertiesWithAllRelations;
};
export function TenantSearchPropertyCard({ property }: TenantSearchPropertyCardProps) {
  const pathname = usePathname();
  const [propertyPhotos, setPropertyPhotos] = useState<PublicMediaFile[]>([]);

  const propertyApplicationCountMap = useMemo(() => {
    return getApplicationsStatusesCountMap(property.applications);
  }, [property.applications]);

  const currentConfirmedApplication = useMemo(() => {
    return property.applications.find((application) => application.status === ApplicationStatuses.CONFIRMED);
  }, [property.applications]);

  useEffect(() => {
    initPropertyPhotos();
  }, [property.property_photos]);

  async function initPropertyPhotos() {
    const _propertyPhotos = await getPublicPropertyPhotosFromStorage(property.property_id);
    setPropertyPhotos(_propertyPhotos);
  }

  const _RenderPropertyStatus = () => {
    if (!property.applications || !property.applications.length) {
      return (
        <div className="flex h-full w-full items-center justify-center gap-2">
          {/* <div className="h-4 w-4 rounded-full bg-orangeDK" /> */}
          <p className="text-sm">Aucune candidature pour le moment</p>
        </div>
      );
    }

    if (Boolean(currentConfirmedApplication)) {
      const rentElaspedMonths = differenceInMonths(new Date(), new Date(currentConfirmedApplication.rental_start_date));
      const generatedIncome = property.rent * rentElaspedMonths;

      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-[#21B86E]" />
            <p className="text-sm font-semibold">
              Loué depuis {format(new Date(currentConfirmedApplication.rental_start_date), "dd/MM/yyyy")}
            </p>
          </div>

          <div className="mx-auto w-full space-y-2 rounded-md bg-white px-6 py-4 text-center font-semibold text-blackDK sm:w-fit">
            <p className="text-lg">Revenus générés</p>
            <p className="text-3xl lg:text-4xl">{generatedIncome.toLocaleString("fr")} €</p>
          </div>
        </div>
      );
    }

    if (
      propertyApplicationCountMap[ApplicationStatuses.PENDING] > 0 ||
      propertyApplicationCountMap[ApplicationStatuses.VALIDATED] > 0
    ) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-5">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-yellowDK" />
            <p className="text-sm">
              En attente de validation{" "}
              {propertyApplicationCountMap[ApplicationStatuses.PENDING] > 0 ? "de votre part" : ""}
            </p>
          </div>

          <Link className="w-full sm:w-fit" href={`${pathname}/${property.property_id}`}>
            <Button className="w-full bg-pinkDK text-sm font-semibold text-white hover:bg-pinkDK sm:w-fit">
              Voir les candidatures
            </Button>
          </Link>
        </div>
      );
    }

    return (
      <div className="flex h-full w-full items-center justify-center gap-2">
        {/* <div className="h-4 w-4 rounded-full bg-orangeDK" /> */}
        <p className="text-sm">Aucune candidature pour le moment</p>
      </div>
    );
  };

  return (
    <div className="tenant-search-property-card grid grid-cols-1 rounded-xl bg-cardLightGrayDK p-4 sm:items-center md:grid-cols-[5fr_auto_2fr]">
      <div className="tenant-search-property-details grid grid-cols-1 items-center gap-0 sm:grid-cols-[minmax(0,18rem)_1fr] sm:gap-8">
        <div className="property-photo-container flex h-full w-full">
          <Link href={`/user/owner/properties/${property.property_id}`}>
            <img
              className="w-full rounded-xl object-cover sm:h-full sm:max-w-72"
              src={propertyPhotos?.[0]?.url || "/logos/dreamkeys-map-pin-logo-with-bg.png"}
              alt={property.webpage_title}
            />
          </Link>
        </div>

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
              <Button className="w-full bg-gray-700 font-bold text-white hover:bg-pinkDK sm:w-fit">
                Voir mon logement
              </Button>
            </Link>
          </footer>
        </div>
      </div>

      <div className="separator h-[1px] w-full bg-black sm:my-4 md:mx-8 md:h-[90%] md:w-[1px]"></div>

      <div className="tenant-search-property-status flex h-full flex-col items-center justify-start md:py-4">
        <header className="mb-4 mt-4 sm:mb-4 sm:mt-0">
          <p className="property-address text-lg font-semibold">Statut du logement</p>
        </header>

        <div className="property-status-content h-full w-full">
          <_RenderPropertyStatus />
        </div>
      </div>
    </div>
  );
}
