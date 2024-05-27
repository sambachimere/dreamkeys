"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { HomeIcon, CreditCardIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";

import { PropertiesWithAllRelations, getPropertyMediaSrc } from "@/services/client/properties-service";
import { formatDate } from "@/lib/utils";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { ApplicationStatuses } from "@/types/database/application-statuses";

export type OwnerSearchPropertyStatusProps = {
  // property: PropertiesWithAllRelations;
  property: any
};
export function OwnerTenantSearchPropertyCard({ property }: OwnerSearchPropertyStatusProps) {
  const [validatedApplication, setValidatedApplication] = useState(null);

  useEffect(() => {
    getValidatedApplication();
    console.log("OwnerTenantSearchPropertyCard: ", property);
  }, [property]);

  function getValidatedApplication() {
    const _validatedApplication = property.applications_summaries?.find(
      (application) => application.application_status === ApplicationStatuses.VALIDATED,
    );

    console.log("property applications: ", property.applications_summaries);
    setValidatedApplication(_validatedApplication);
  }

  function displayApplicationsStatus(pendingCount, refusedCount, validatedCount) {
    if (pendingCount > 0) {
      return (
        <>
          <div className="flex h-full items-center justify-center gap-2">
            <div className="h-4 w-4 rounded-full bg-[#FFCF00]" />
            <p className="font-semibold">
              {pendingCount} candidature{pendingCount > 1 ? "s" : ""} en attente
            </p>
          </div>
          <div className="w-full">
            <Link href="#">
              <button className="w-full rounded-md bg-[#FF385D] px-4 py-2 text-lg font-semibold text-white lg:text-xl">
                Voir les candidatures
              </button>
            </Link>
          </div>
        </>
      );
    } else if (pendingCount === 0 && validatedCount === 1) {
      return (
        <>
          <div className="text-center">
            <div className="flex h-full items-center justify-center gap-2">
              <div className="h-4 w-4 rounded-full bg-[#21B86E]" />
              {/* TODO: rental_start_date is not fetched. fix this.  */}
              <p className="font-semibold">Loué depuis le {formatDate(validatedApplication?.rental_start_date)}</p>
            </div>
          </div>

          <div className="mx-auto w-full space-y-2 rounded-md bg-white px-6 py-4 text-center font-semibold text-blackDK sm:w-fit">
            <p className="text-lg">Revenus générés</p>
            <p className="text-3xl lg:text-4xl">26 493 €</p>
          </div>
        </>
      );
    } else {
      return (
        <>
          <div className="flex h-full items-center justify-center gap-2">
            <div className="h-4 w-4 rounded-full bg-[#D11212]" />
            <p className="font-semibold">Aucune candidature</p>
          </div>
          <div className="w-full">
            <a
              href={`/appartements/${property.webpage_slug}`}
              target="_blank"
              className="inline-block w-full rounded-md bg-[#21B86E] px-4 py-2 text-center text-lg font-semibold text-white lg:text-xl"
            >
              Voir l'annonce
            </a>
          </div>
        </>
      );
    }
  }

  return (
    <div className="overflow-hidden rounded-[16px] bg-[#EFEFF2] xl:h-[275px]">
      <div className="flex h-full flex-col items-center gap-6 p-6 sm:flex-row">
        <div className="flex h-full w-full flex-col justify-center gap-4 border-b border-blackDK pb-5 sm:border-b-0 sm:pb-0">
          <div className="flex flex-col gap-5 sm:flex-row lg:gap-10">
            <div className="flex aspect-[4/3] overflow-hidden sm:w-64">
              <div className="aspect-[4/3] h-full">
                <Link href={`/user/owner/properties/${property.property_id}`}>
                  <img
                    src={getPropertyMediaSrc(property.property_medias?.[0] as PropertyMedia)}
                    className="aspect-[4/3] h-full rounded-[16px] object-cover"
                    alt=""
                  />
                </Link>
              </div>
            </div>

            {/* Properties details */}
            <div className="flex h-full flex-col justify-around gap-3">
              <Link href={`/user/owner/properties/${property.property_id}`}>
                <p className="text-lg font-semibold text-blackDK xl:text-xl">{property.address}</p>
              </Link>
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

              <Link
                href={`/user/owner/properties/${property.property_id}`}
                className="mt-2 inline-block w-full rounded-md bg-blackDK px-4 py-2 text-center text-lg font-semibold text-white sm:w-fit lg:text-xl"
              >
                Voir mon logement
              </Link>
            </div>
          </div>
        </div>

        <div className="flex h-full flex-col justify-between gap-4 border-blackDK text-blackDK sm:w-2/3 sm:border-l sm:pl-6 md:pl-10 xl:w-2/3">
          <h2 className="text-center text-xl font-semibold lg:text-2xl">Statut du logement</h2>
          {displayApplicationsStatus(property.pending_count, property.refused_count, property.validated_count)}
        </div>
      </div>
    </div>
  );
}
