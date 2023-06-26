import { PropertiesWithAllRelations, getPropertyMediaSrc } from "@/services/PropertiesService";
import { PropertyMedia } from "@/types/database/PropertyMedia";
import { InfosStatus, getPropertyInfosStatus } from "@/utils/PropertiesUtils";
import { CheckCircleIcon, ExclamationCircleIcon, ClockIcon, XMarkIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState, useEffect } from "react";
import { PropertyDocumentStatus } from "./PropertyDocumentStatus";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
};
export function PropertyCard({ property }: PropertyCardProps) {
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

  const _InfosStatusBadge = () => {
    const { documents, medias } = infosStatus;

    if (documents && medias) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-green-500 border border-green-500 rounded-full">
          <CheckCircleIcon className="h-6" />
          <p>Complet</p>
        </div>
      );
    }

    if (!documents) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if (!medias) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }
  };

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
                <Link href={`/user/owner/properties/${property.property_id}`}>
                  <img
                    src={getPropertyMediaSrc(property.property_medias?.[0] as PropertyMedia)}
                    className="h-full aspect-[4/3] object-cover"
                    alt=""
                  />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              {/* Properties details */}
              <div>
                <Link href={`/user/owner/properties/${property.property_id}`}>
                  <p className="text-greenDK text-xl">{property.address}</p>
                </Link>
                <p className="text-lg">
                  {property.surface.toLocaleString("fr")} m² - {property.price.toLocaleString("fr")} €{" "}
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
          <div>
            <button className="flex items-end text-greenDK" onClick={() => alert("Show Mandat")}>
              <ChevronRightIcon className="h-6" />
              <p className="underline">Voir le mandat</p>
            </button>
          </div>
        </div>

        <div className="sm:w-1/2 flex flex-col justify-between border-b-2 sm:border-l-2 border-lightGrayDK">
          <div className="flex justify-between items-center">
            <p className="font-semibold">Information sur le logement</p>
            <_InfosStatusBadge />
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
        </div>

        <PropertyDocumentStatus property={property} />
      </div>
    </div>
  );
}
