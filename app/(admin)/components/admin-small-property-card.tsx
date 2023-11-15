import { PropertiesWithAllRelations, getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/PropertyMedia";
import { InfosStatus, getPropertyInfosStatus } from "@/lib/PropertiesUtils";
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
  XMarkIcon,
  ChevronRightIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState, useEffect } from "react";

import { AdminPropertyDocumentStatus } from "./admin-property-document-status";
import { AdminInfosStatusBadge } from "./admin-infos-status-badge";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
};
export function AdminSmallPropertyCard({ property }: PropertyCardProps) {
  const [infosStatus, setInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });

  useEffect(() => {
    getCurrentPropertyInfoStatus(property);
  }, [property]);

  function getCurrentPropertyInfoStatus(property: PropertiesWithAllRelations) {
    const _infosStatus = getPropertyInfosStatus(property);
    setInfosStatus(_infosStatus);
  }

  return (
    // <div className="overflow-hidden rounded-lg bg-white shadow-shadowDK">
    <div className="flex flex-col justify-between [&>*]:p-4 rounded-lg bg-white shadow-shadowDK">
      {/* Properties details */}
      <div className="w-full flex flex-col gap-4">
        <div className="flex gap-4">
          <div className="w-32 h-24 flex border overflow-hidden">
            {/* Properties photos */}
            {/* {property.property_medias.map((propertyMedia: PropertyMedia) => (
                <div key={propertyMedia.image_filepath} className="h-full aspect-[4/3] flex items-center justify-center">
                  <img src={getPropertyMediaSrc(propertyMedia)} className="h-full aspect-[4/3] object-cover" alt="" />
                </div>
              ))} */}
            <div className="h-full w-full flex items-center justify-center">
              <Link href={`/user/owner/properties/${property.property_id}`}>
                {property.property_medias?.length === 0 ? (
                  <div className="flex flex-col items-center text-grayDK text-center">
                    <Cog6ToothIcon className="h-5 w-5 shrink-0 text-grayDK" aria-hidden="true" />
                    <h3 className="text-xs px-3">Annonce en cours de création par DreamKeys</h3>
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
              <Link href={`/user/owner/properties/${property.property_id}`}>
                <p className="text-greenDK text-md">{property.address}</p>
              </Link>
              <p className="text-sm">
                {property.surface?.toLocaleString("fr")} m² - {property.rent?.toLocaleString("fr")} €{" "}
              </p>
              <p className="text-sm text-grayDK">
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
        <div>
          <button className="flex items-end text-greenDK" onClick={() => alert("Show Mandat")}>
            <ChevronRightIcon className="h-5" />
            <p className="underline text-sm">Voir le mandat</p>
          </button>
        </div>
      </div>

      <div className="w-full flex flex-row gap-5 justify-between">
        <div className="flex flex-col justify-between border-lightGrayDK">
          <div className="flex flex-col gap-2">
            <p className="font-semibold text-sm">Information sur le logement</p>
            <AdminInfosStatusBadge infosStatus={infosStatus} />
          </div>

          {/* <div className="grid grid-rows-3 gap-1 py-4 sm:hidden"></div> */}

          {/* {!infosStatus.documents && (
            <div className="text-sm">
              <p>Veuillez completer vos informations pour permettre la mise en location</p>
            </div>
          )} */}

          <Link href={`/admin/dashboard/properties/${property.property_id}`} className="text-sm">
            <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les informations</button>
          </Link>
          {/* TODO: ? */}
          {/* <Link href={`/admin/dashboard/properties/${property.property_id}`} className="text-sm">
            {infosStatus.documents ? (
              <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les informations</button>
            ) : (
              <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white">Completer</button>
            )}
          </Link> */}
        </div>

        <AdminPropertyDocumentStatus property={property} />
      </div>
    </div>
    // </div>
  );
}
