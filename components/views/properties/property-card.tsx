import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import { PropertiesWithAllRelations, getPropertyMediaSrc } from "@/services/client/properties-service";
import { getProfileLastUnsignedMandate } from "@/services/client/mandates-legacy-service";

import { PropertyDocumentStatus } from "./property-document-status";
import { InfosStatusBadge } from "./infos-status-badge";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
  XMarkIcon,
  ChevronRightIcon,
  HomeIcon,
  Cog6ToothIcon,
  CreditCardIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { InfosStatus, getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import { formatDate } from "@/lib/utils";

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
  // const [mandateHasBeenSigned, setMandateHasBeenSigned] = useState(null);

  // useEffect(() => {
  //   // console.log("property", property);
  //   getCurrentPropertyInfoStatus(property);
  //   getValidatedApplication();

  //   const fetchLastUnsignedMandate = async () => {
  //     const lastUnsignedMandate = await getProfileLastUnsignedMandate({
  //       profileId: profile.profile_id,
  //       lastProfileMandateId: profile.last_mandate_id,
  //     });

  //     if (!lastUnsignedMandate) return;

  //     if (lastUnsignedMandate.id === property.mandate_id) {
  //       setMandateHasBeenSigned(false);
  //       return;
  //     }
  //     setMandateHasBeenSigned(true);

  //     return;
  //   };

  //   fetchLastUnsignedMandate();
  // }, [property]);

  // const lastUnsignedMandate = await getProfileLastUnsignedMandate({
  //   profileId: profile.profile_id,
  //   lastProfileMandateId: profile.last_mandate_id,
  // });

  // useEffect(() => {
  //   console.log("validatedApplication", validatedApplication);
  // }, [validatedApplication]);

  function getCurrentPropertyInfoStatus(property: PropertiesWithAllRelations) {
    const _infosStatus = getPropertyInfosStatus(property);
    setInfosStatus(_infosStatus);
  }

  function getValidatedApplication() {
    const _validatedApplication = property.applications?.find(
      (application) => application.status === ApplicationStatuses.VALIDATED,
    );
    setValidatedApplication(_validatedApplication);
  }

  function linkRedirection() {
    const _mandateHasBeenSigned = (property.mandates?.[0]?.mandate_metadata as MandateMetadata)?.is_document_signed;
    if (mandateHasBeenSigned === true) {
      return `/user/owner/properties/${property.property_id}`;
    } else {
      return profile.current_create_property_page;
    }
  }

  return (
    <div className="overflow-hidden rounded-[16px] bg-[#EFEFF2] xl:h-[275px]">
      <div className="flex h-full flex-col items-center gap-6 p-6 sm:flex-row">
        {/* Properties details */}
        <div className="flex h-full w-full flex-col justify-center gap-4 border-b border-blackDK pb-5 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
          <div className="flex flex-col gap-5 sm:flex-row lg:gap-10">
            <div className="flex aspect-[4/3] overflow-hidden sm:w-64">
              {/* Properties photos */}
              {/* {property.property_medias.map((propertyMedia: PropertyMedia) => (
                <div key={propertyMedia.image_filepath} className="h-full aspect-[4/3] flex items-center justify-center">
                  <img src={getPropertyMediaSrc(propertyMedia)} className="h-full aspect-[4/3] object-cover" alt="" />
                </div>
              ))} */}
              <div className="aspect-[4/3] h-full">
                {/* <Link href={`/user/owner/properties/${property.property_id}`}> */}
                <Link
                  href={`${
                    mandateHasBeenSigned
                      ? `/user/owner/properties/${property.property_id}`
                      : profile.current_create_property_page
                  }`}
                >
                  {property.property_medias?.length === 0 || !property.property_medias ? (
                    <Image
                      src={ProprietyCreationInProgress}
                      alt="Image logement en cours de création"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <img
                      src={getPropertyMediaSrc(property.property_medias?.[0] as PropertyMedia)}
                      className="aspect-[4/3] h-full rounded-[16px] object-cover"
                      alt=""
                    />
                  )}
                </Link>
              </div>
            </div>

            {/* Properties details */}
            <div className="flex h-full flex-col justify-around gap-3">
              <Link
                href={`${
                  mandateHasBeenSigned
                    ? `/user/owner/properties/${property.property_id}`
                    : profile.current_create_property_page
                }`}
              >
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
                // <div className="mt-2 w-full">
                <Link
                  href={`/user/owner/properties/${property.property_id}`}
                  className="mt-2 inline-block w-full rounded-md bg-blackDK px-4 py-2 text-center text-lg font-semibold text-white sm:w-fit lg:text-xl"
                >
                  Voir mon logement
                </Link>
                // </div>
              )}
            </div>

            {/* TODO: */}
            {/* {!infosStatus.documents && (
                <div className="flex items-center text-red-500">
                  <XMarkIcon className="h-4" />
                  <p className="text-sm font-semibold">En attente d'informations manquantes</p>
                </div>
              )} */}
          </div>

          {/* TODO: delete if not needed */}
          {/* {mandateHasBeenSigned === true ? (
            <div>
              <button className="flex items-end text-greenDK" onClick={() => alert("Show Mandat")}>
                <ChevronRightIcon className="h-6" />
                <p className="underline">Voir le mandat</p>
              </button>
            </div>
          ) : null} */}
        </div>

        <div className="flex h-full flex-col justify-between gap-4 border-blackDK text-blackDK sm:w-2/3 sm:pl-6 md:pl-10 xl:w-2/3">
          <h2 className="text-center text-lg font-semibold">Statut du logement</h2>
          {property.is_rented ? (
            <>
              <div className="text-center">
                <div className="flex h-full items-center justify-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-[#21B86E]" />
                  <p className="font-semibold">Loué depuis le {formatDate(validatedApplication?.rental_start_date)}</p>
                </div>
                {/* <p className="font-semibold">Nombre de locataires: {validatedApplication?.tenant_files?.tenants?.length}</p> */}
              </div>

              <div className="mx-auto w-full space-y-2 rounded-md bg-white px-6 py-4 text-center font-semibold text-blackDK sm:w-fit">
                <p className="text-lg">Revenus générés</p>
                <p className="text-2xl">€</p>
              </div>
            </>
          ) : (
            <>
              {/* TODO: */}
              {/* <div className="sm:w-1/2 flex flex-col justify-between border-b-2 sm:border-l-2 border-lightGrayDK">
              <div className="flex justify-between items-center">
                <p className="font-semibold">Information sur le logement</p>
                <InfosStatusBadge infosStatus={infosStatus} />
              </div>

              <div className="grid grid-rows-3 gap-1 py-4 sm:hidden"></div>

              {!infosStatus.documents && (
                <div className="text-sm">
                  <p>Veuillez completer vos informations pour permettre la mise en location</p>
                </div>
              )}

              <Link href={`/user/owner/properties/${property.property_id}`}>
                {infosStatus.documents ? (
                  <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les informations</button>
                ) : (
                  <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white">Completer les informations</button>
                )}
              </Link>
            </div> */}
              {mandateHasBeenSigned === true ? (
                <PropertyDocumentStatus property={property} />
              ) : (
                <>
                  <div className="flex h-full items-center justify-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-[#D11212]" />
                    <p className="font-semibold">Propriété en cours de création</p>
                  </div>
                  <div className="w-full">
                    {/* <Link href={profile.current_create_property_page}> */}
                    <Link href={"/user/owner/properties/create"}>
                      <button className="w-full rounded-md bg-[#FF385D] px-4 py-2 text-lg font-semibold text-white">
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
