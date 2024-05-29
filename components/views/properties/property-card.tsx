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

  const [validatedApplication, setValidatedApplication] = useState(null);

  return (
    <div className="overflow-hidden rounded-[16px] bg-cardLightGrayDK xl:h-[255px]">
      <div className="flex h-full flex-col items-center gap-6 p-6 xl:flex-row">
        <div className="flex h-full w-full flex-col justify-center gap-4">
          <div className="flex h-full flex-col gap-5 sm:flex-row lg:gap-10">
            {/* Properties photos */}
            <Link
              href={`${
                mandateHasBeenSigned
                  ? `/user/owner/properties/${property.property_id}`
                  : profile.current_create_property_page
              }`}
              className="inline-block h-full w-full sm:w-1/2 xl:w-1/3"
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
                  className="h-full w-full rounded-[16px] object-cover object-center"
                  alt=""
                />
              )}
            </Link>
            {/* </div> */}

            <div className="w-ful flex h-full flex-col justify-between gap-6 sm:w-1/2 xl:gap-2">
              <div className="flex h-full flex-col gap-3">
                <Link href={`/user/owner/properties/${property.property_id}`}>
                  <p className="font-semibold text-blackDK md:text-base">{property.address}</p>
                </Link>
                <div className="flex items-center gap-6">
                  <HomeIcon className="w-5" />
                  <p className="text-sm">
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
                    <p className="text-sm">{property.rent}€/mois</p>
                    <p className="text-xs text-[#A8A8A8]">Dont {property.charges}€ de charges</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <ArrowsPointingOutIcon className="w-5" />
                  <p className="text-sm">{property.surface?.toLocaleString("fr")} m²</p>
                </div>
              </div>
              <Link
                href={`/user/owner/properties/${property.property_id}`}
                className="inline-block w-full rounded-md bg-blackDK px-4 py-2 text-center text-sm font-semibold text-white transition-colors duration-300 hover:bg-pinkDK sm:w-fit"
              >
                Voir mon logement
              </Link>
            </div>
          </div>
        </div>

        <div
          className={cn(
            "flex h-full w-full flex-col justify-between gap-4 border-t border-blackDK pt-5 text-blackDK",
            "xl:w-1/2 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0 2xl:pl-10",
          )}
        >
          <h2 className="text-center font-semibold md:text-lg">Statut du logement</h2>
          {property.is_rented ? (
            <>
              <div className="text-center">
                <div className="flex h-full items-center justify-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#21B86E]"></div>
                  <p className="text-sm font-semibold md:text-base">
                    {validatedApplication?.rental_start_date
                      ? `Loué depuis le ${formatDate(validatedApplication?.rental_start_date)}`
                      : "Ce logement est en location"}
                  </p>
                </div>
              </div>
              <Link
                href={`/user/owner/properties/${property.property_id}/finances`}
                className="w-full rounded-md bg-white px-4 py-2 text-center font-semibold text-black transition-colors duration-300 hover:bg-opacity-90"
              >
                Voir les revenus générés
              </Link>
            </>
          ) : (
            <>
              {/* {mandateHasBeenSigned === true ? ( */}
              {true ? (
                <PropertyDocumentStatus property={property} />
              ) : (
                <>
                  <div className="flex h-full items-center justify-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-[#D11212] md:h-4 md:w-4" />
                    <p className="text-sm font-semibold md:text-base">Propriété en cours de création</p>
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
