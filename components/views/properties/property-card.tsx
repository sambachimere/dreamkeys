import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { PropertiesWithAllRelations, getPropertyMediaSrc } from "@/services/client/properties-service";

import { PropertyDocumentStatus } from "./property-document-status";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { HomeIcon, CreditCardIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline";
import { InfosStatus } from "@/lib/properties/properties-utils";
import { cn, formatDate } from "@/lib/utils";

import ProprietyCreationInProgress from "@/public/images/propriety-creation-in-progress.png";
import { Profiles } from "@/services/client/profile-service";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { MandateMetadata } from "@/types/database/profiles/mandata-metadata";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
  profile: Profiles["Row"];
};
export function PropertyCard({ property, profile }: PropertyCardProps) {
  console.log("PropertyCard -> property: ", property);
  const mandateHasBeenSigned = (property.mandates?.[0]?.mandate_metadata as MandateMetadata)?.is_document_signed;

  const [infosStatus, setInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });
  const [validatedApplication, setValidatedApplication] = useState(null);

  return (
    <div className="overflow-hidden rounded-[16px] bg-[#EFEFF2] xl:h-[275px]">
      <div className="flex h-full flex-col items-center gap-6 p-6 sm:flex-row">
        <div className="flex h-full w-full flex-col justify-center gap-4">
          <div className="flex flex-col gap-5 sm:flex-row lg:gap-10">
            <div className="flex aspect-[4/3] overflow-hidden sm:w-64">
              {/* Properties photos */}
              <div className="aspect-[4/3] h-full">
                <Link
                  href={`${
                    mandateHasBeenSigned
                      ? `/user/owner/properties/${property.property_id}`
                      : profile.current_create_property_page
                  }`}
                >
                  {property.property_photos?.length === 0 || !property.property_photos ? (
                    <Image
                      src={ProprietyCreationInProgress}
                      alt="Image logement en cours de création"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <img
                      src={getPropertyMediaSrc(property.property_photos?.[0] as PropertyMedia)}
                      className="aspect-[4/3] h-full rounded-[16px] object-cover"
                      alt=""
                    />
                  )}
                </Link>
              </div>
            </div>

            <div className="flex h-full flex-col justify-around gap-3">
              <Link href={`/user/owner/properties/${property.property_id}`}>
                <p className="text-lg font-semibold text-blackDK">{property.address}</p>
              </Link>
              <div className="flex items-center gap-6">
                <HomeIcon className="w-5" />
                <p className="text-md">
                  {property.number_of_rooms
                    ? property.number_of_rooms === "1"
                      ? "Studio"
                      : "T" + property.number_of_rooms + " -"
                    : null}{" "}
                  {property.furnished
                    ? property.furnished === PropertyStates.FURNISHED
                      ? "Meublé"
                      : "Non meublé"
                    : null}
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
              {mandateHasBeenSigned && (
                <Link
                  href={`/user/owner/properties/${property.property_id}`}
                  className="mt-2 inline-block w-full rounded-md bg-blackDK px-4 py-2 text-center font-semibold text-white sm:w-fit"
                >
                  Voir mon logement
                </Link>
              )}
            </div>
          </div>
        </div>

        <div
          className={cn(
            "flex w-full h-full flex-col justify-between gap-4 border-t border-blackDK text-blackDK pt-5",
            "sm:w-1/2 sm:border-l sm:border-t-0 sm:pt-0 sm:pl-6 md:pl-10 xl:w-1/2",
          )}
        >
          <h2 className="text-center text-lg font-semibold">Statut du logement</h2>
          {property.is_rented ? (
            <>
              <div className="text-center">
                <div className="flex h-full items-center justify-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-[#21B86E]" />
                  <p className="font-semibold">
                    {validatedApplication?.rental_start_date
                      ? `Loué depuis le ${formatDate(validatedApplication?.rental_start_date)}`
                      : "Ce logement est en location"}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              {mandateHasBeenSigned === true ? (
                <PropertyDocumentStatus property={property} />
              ) : (
                <>
                  <div className="flex h-full items-center justify-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-[#D11212]" />
                    <p className="font-semibold">Propriété en cours de création</p>
                  </div>
                  <div className="w-full">
                    <Link href={"/user/owner/properties/create"}>
                      <button className="w-full rounded-md bg-[#FF385D] px-4 py-2 font-semibold text-white">
                        Terminer la création{" "}
                      </button>
                    </Link>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
