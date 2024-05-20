import Link from "next/link";
import Image from "next/image";

import { HomeIcon, CurrencyEuroIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";
import { ClockIcon, CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";

import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { ApplicationStatuses } from "@/types/database/application-statuses";

export type PropertyCardProps = {
  property: any;
};
export function OwnerApplicationPropertyCard({ property }: PropertyCardProps) {
  function displayApplicationsStatus(pendingCount, refusedCount, validatedCount) {
    if (pendingCount > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-blue-500 px-2 py-2 text-blue-500">
          <ClockIcon className="h-6" />
          <p>
            {pendingCount} candidature{pendingCount > 1 ? "s" : ""} en attente
          </p>
        </div>
      );
    } else if (pendingCount === 0 && validatedCount === 1) {
      return (
        <div>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-greenDK px-2 py-2 text-greenDK">
            <CheckCircleIcon className="h-6" />
            <p>Vous avez accepté une candidature</p>
          </div>
          {refusedCount > 0 ? (
            <p className="text-orangeDK">
              {refusedCount} {refusedCount > 1 ? "candidatures ont été refusées" : "candidature a été refusée"}
            </p>
          ) : null}
        </div>
      );
    }
  }

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-shadowDK">
      <div className="flex flex-col sm:flex-row [&>*]:p-4">
        <div className="flex w-full flex-col justify-between gap-4 border-b-2">
          <div className="gap-4 sm:flex">
            <div className="flex aspect-[4/3] overflow-hidden border sm:w-64">
              <div className="flex aspect-[4/3] h-full items-center justify-center">
                <Image
                  src={getPropertyMediaSrc(property.property_medias?.[0] as PropertyMedia)}
                  width={400}
                  height={300}
                  className="aspect-[4/3] h-full object-cover"
                  alt={`Property ${property.address} image`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 ">
              <p className="text-xl font-semibold text-greenDK">{property.address}</p>

              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                  <HomeIcon className="h-5 w-5 text-greenDK" />
                  <p className="">
                    {property.number_of_rooms === "1" ? "Studio" : "T" + property.number_of_rooms} ●{" "}
                    {property.furnished === PropertyStates.FURNISHED ? "Meublé" : "Non meublé"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
                  <div>
                    <p className="text-greenDK">{property.rent}€/mois</p>
                    <p className="text-grayDK">Dont {property.charges}€ de charges</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
                  <p className="">{property.surface}m2</p>
                </div>
              </div>

              <Link
                href={`/appartements/${property?.webpage_slug}`}
                className="w-full rounded-full border border-greenDK px-5 py-2 text-center text-greenDK "
              >
                Voir le logement
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between border-b-2 border-lightGrayDK sm:w-1/2 sm:border-l-2">
          <p className="text-lg font-semibold">Informations</p>
          {displayApplicationsStatus(property?.pending_count, property?.refused_count, property?.validated_count)}
          {/* <p className="font-semibold">Nombres de candidatures en attentes</p> */}

          {/* <div className="text-lg">
            <p className="text-greenDK">
              {property?.pending_count} candidature{property?.pending_count > 1 ? "s" : ""} en attente
            </p>
            <p className="text-red-500">{property?.refused_count} candidatures refusées</p>
          </div> */}

          <Link
            href={`/user/owner/applications/${property?.webpage_slug}`}
            className="w-full rounded-full bg-greenDK px-4 py-2 text-center text-white"
          >
            Voir les candidatures
          </Link>
        </div>
      </div>
    </div>
  );
}
