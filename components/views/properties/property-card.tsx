import Link from "next/link";
import { useState, useEffect } from "react";

import { PropertiesWithAllRelations, getPropertyMediaSrc } from "@/services/client/properties-service";
import { getProfileLastUnsignedMandate } from "@/services/client/mandates-service";

import { PropertyDocumentStatus } from "./property-document-status";
import { InfosStatusBadge } from "./infos-status-badge";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
  XMarkIcon,
  ChevronRightIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { InfosStatus, getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import { formatDate } from "@/lib/utils";
import { set } from "date-fns";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
  profile: any;
};
export function PropertyCard({ property, profile }: PropertyCardProps) {
  const [infosStatus, setInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });
  const [validatedApplication, setValidatedApplication] = useState(null);
  const [mandateHasBeenSigned, setMandateHasBeenSigned] = useState(null);

  useEffect(() => {
    // console.log("property", property);
    getCurrentPropertyInfoStatus(property);
    getValidatedApplication();

    const fetchLastUnsignedMandate = async () => {
      const lastUnsignedMandate = await getProfileLastUnsignedMandate({
        profileId: profile.profile_id,
        lastProfileMandateId: profile.last_mandate_id,
      });
      console.log("PropertyCard -> lastUnsignedMandate", lastUnsignedMandate);

      if (!lastUnsignedMandate) return;

      console.log("Property id : ", property.mandate_id);
      console.log("lastUnsignedMandate.id : ", lastUnsignedMandate.id);
      if (lastUnsignedMandate.id === property.mandate_id) {
        setMandateHasBeenSigned(false);
        return;
      }
      setMandateHasBeenSigned(true);
      return;
    };

    fetchLastUnsignedMandate();
  }, [property]);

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
      (application) => application.status === ApplicationStatuses.VALIDATED
    );
    setValidatedApplication(_validatedApplication);
  }

  function linkRedirection() {
    if (mandateHasBeenSigned === true) {
      return `/user/owner/properties/${property.property_id}`;
    } else {
      return profile.current_create_property_page;
    }
  }

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-shadowDK">
      <div className="flex flex-col sm:flex-row [&>*]:p-4">
        {/* Properties details */}
        <div className="w-full flex flex-col justify-between gap-4 border-b-2">
          <div className="sm:flex gap-4">
            <div className="sm:w-64 aspect-[4/3] flex border overflow-hidden">
              {/* Properties photos */}
              {/* {property.property_medias.map((propertyMedia: PropertyMedia) => (
                <div key={propertyMedia.image_filepath} className="h-full aspect-[4/3] flex items-center justify-center">
                  <img src={getPropertyMediaSrc(propertyMedia)} className="h-full aspect-[4/3] object-cover" alt="" />
                </div>
              ))} */}
              <div className="h-full aspect-[4/3] flex items-center justify-center">
                {/* <Link href={`/user/owner/properties/${property.property_id}`}> */}
                <Link
                  href={`${
                    mandateHasBeenSigned ? `/user/owner/properties/${property.property_id}` : profile.current_create_property_page
                  }`}
                >
                  {property.property_medias?.length === 0 || !property.property_medias ? (
                    <div className="flex flex-col items-center text-grayDK text-center">
                      <Cog6ToothIcon className="h-9 w-9 shrink-0 text-grayDK" aria-hidden="true" />
                      <h3 className="text-xl">Annonce en cours de création par DreamKeys</h3>
                      {/* <p>Revenez dans quelques instants</p> */}
                    </div>
                  ) : (
                    <img
                      src={getPropertyMediaSrc(property.property_medias?.[0] as PropertyMedia)}
                      className="h-full aspect-[4/3] object-cover"
                      alt=""
                    />
                  )}
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              {/* Properties details */}
              <div>
                <Link
                  href={`${
                    mandateHasBeenSigned ? `/user/owner/properties/${property.property_id}` : profile.current_create_property_page
                  }`}
                >
                  <p className="text-greenDK text-xl">{property.address}</p>
                </Link>
                <p className="text-lg">
                  {property.surface?.toLocaleString("fr")} m² - {property.rent?.toLocaleString("fr")} €{" "}
                </p>
                <p className="text-lg text-grayDK">
                  {property.floor_nb}e {property.floor_nb ? "étage" : ""}
                </p>
              </div>

              {/* Properties notif/alerts ("missing information/documents") */}
              {!infosStatus.documents && (
                <div className="flex items-center text-red-500">
                  <XMarkIcon className="h-4" />
                  <p className="text-sm font-semibold">En attente d'informations manquantes</p>
                </div>
              )}
            </div>
          </div>

          {mandateHasBeenSigned === true ? (
            <div>
              <button className="flex items-end text-greenDK" onClick={() => alert("Show Mandat")}>
                <ChevronRightIcon className="h-6" />
                <p className="underline">Voir le mandat</p>
              </button>
            </div>
          ) : null}
        </div>

        {property.is_rented ? (
          <div className=" flex flex-col justify-between border-b-2 sm:border-l-2 border-lightGrayDK">
            <p className="font-semibold text-greenDK underline">
              Votre logement est en location depuis le {formatDate(validatedApplication?.rental_start_date)}
            </p>

            <p className="font-semibold">Nombre de locataires: {validatedApplication?.tenant_files?.tenants?.length}</p>

            <Link
              href={`/user/owner/properties/${property.property_id}`}
              className="w-full px-4 py-2 bg-greenDK rounded-full text-white text-center"
            >
              Voir le logement
            </Link>
          </div>
        ) : (
          <>
            {/* TODO */}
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
              <div className="sm:w-1/2 flex flex-col justify-between border-b-2 sm:border-l-2 border-lightGrayDK">
                <div className="flex justify-center items-center h-full">
                  <p className="font-semibold underline">Propriété en cours de création</p>
                </div>

                <div className="w-full">
                  <Link href={profile.current_create_property_page}>
                    <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white">Terminer la création </button>
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
