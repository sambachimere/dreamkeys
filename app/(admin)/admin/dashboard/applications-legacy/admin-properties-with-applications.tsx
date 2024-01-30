"use client";

import Link from "next/link";
import Image from "next/image";

import { HomeIcon, CurrencyEuroIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";
import { ClockIcon, CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";

import { PropertyStates } from "@/types/database/OwnerOnboarding/PropertyStates";
import { getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";

export const AdminPropertiesWithApplications = ({ propertiesWithApplications }) => {
  return (
    <div className="p-4">
      <header className="">
        <h2 className="text-4xl">Candidatures</h2>
      </header>

      {/* Properties list */}
      <div className="flex flex-col gap-4 py-8">
        {propertiesWithApplications.map((propertyWithApplication) => (
          <AdminPropertyWithApplicationsCard key={propertyWithApplication.property_id} property={propertyWithApplication} />
        ))}
      </div>
    </div>
  );
};

export type PropertyCardProps = {
  property: any;
};
export function AdminPropertyWithApplicationsCard({ property }: PropertyCardProps) {
  function displayApplicationsStatus(pendingCount, refusedCount) {
    if (pendingCount > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-blue-500 border border-blue-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>
            {pendingCount} candidature{pendingCount > 1 ? "s" : ""} en attente
          </p>
        </div>
      );
    } else if (pendingCount === 0 && refusedCount > 0) {
      return (
        <div>
          <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-greenDK border border-greenDK rounded-full">
            <CheckCircleIcon className="h-6" />
            <p>Une candidature a été acceptée</p>
          </div>
          <p className="text-orangeDK">
            {refusedCount} {refusedCount > 1 ? "candidatures ont été refusées" : "candidature a été refusée"}
          </p>
        </div>
      );
    }
  }

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-shadowDK">
      <div className="flex flex-col sm:flex-row [&>*]:p-4">
        <div className="w-full flex flex-col justify-between gap-4 border-b-2">
          <div className="sm:flex gap-4">
            <div className="sm:w-64 aspect-[4/3] flex border overflow-hidden">
              <div className="h-full aspect-[4/3] flex items-center justify-center">
                <Image
                  src={getPropertyMediaSrc(property.property_medias?.[0] as PropertyMedia)}
                  width={400}
                  height={300}
                  className="h-full aspect-[4/3] object-cover"
                  alt={`Property ${property.address} image`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 ">
              <p className="text-greenDK font-semibold text-xl">{property.address}</p>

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
                className="border border-greenDK px-5 py-2 text-greenDK rounded-full w-full text-center "
              >
                Voir le logement
              </Link>
            </div>
          </div>
        </div>

        <div className="sm:w-1/2 flex flex-col justify-between border-b-2 sm:border-l-2 border-lightGrayDK">
          <p className="font-semibold text-lg">Informations</p>
          {displayApplicationsStatus(property?.pending_count, property?.refused_count)}
          {/* <p className="font-semibold">Nombres de candidatures en attentes</p> */}

          {/* <div className="text-lg">
            <p className="text-greenDK">
              {property?.pending_count} candidature{property?.pending_count > 1 ? "s" : ""} en attente
            </p>
            <p className="text-red-500">{property?.refused_count} candidatures refusées</p>
          </div> */}

          <Link
            href={`/admin/dashboard/applications/${property?.webpage_slug}`}
            className="w-full px-4 py-2 bg-greenDK rounded-full text-white text-center"
          >
            Voir les candidatures
          </Link>
        </div>
      </div>
    </div>
  );
}
