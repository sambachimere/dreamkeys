import Link from 'next/link';
import { useState, useEffect } from 'react';

import {
  XMarkIcon,
  ChevronRightIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline';

import { AdminPropertyDocumentStatus } from '@/components/views/properties/admin/admin-property-document-status';
import { AdminInfosStatusBadge } from '@/components/views/properties/admin/admin-infos-status-badge';

import {
  PropertiesWithAllRelations,
  getPropertyMediaSrc,
} from '@/services/client/properties-service';
import { PropertyMedia } from '@/types/database/Properties/property-medias/PropertyMedia';
import {
  InfosStatus,
  getPropertyInfosStatus,
} from '@/lib/properties/properties-utils';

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
    <div className="shadow-shadowDK flex flex-col justify-between rounded-lg bg-white [&>*]:p-4">
      {/* Properties details */}
      <div className="flex w-full flex-col gap-4">
        <div className="flex gap-4">
          <div className="flex h-24 w-32 overflow-hidden border">
            <div className="flex h-full w-full items-center justify-center">
              <div>
                {property.property_medias?.length === 0 ? (
                  <div className="text-grayDK flex flex-col items-center text-center">
                    <Cog6ToothIcon
                      className="text-grayDK h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="px-3 text-xs">
                      Annonce en cours de création par DreamKeys
                    </h3>
                  </div>
                ) : (
                  <img
                    src={getPropertyMediaSrc(
                      property.property_medias?.[0] as PropertyMedia,
                    )}
                    className="aspect-[4/3] h-full object-cover"
                    alt=""
                  />
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            {/* Properties details */}
            <div>
              <p className="text-md text-greenDK">{property.address}</p>

              <p className="text-sm">
                {property.surface?.toLocaleString('fr')} m² -{' '}
                {property.rent?.toLocaleString('fr')} €{' '}
              </p>
              <p className="text-grayDK text-sm">
                {property.floor_nb}e {property.floor_nb ? 'étage' : ''}
              </p>
            </div>

            {/* Properties notif/alerts ("missing information/documents") */}
            {!infosStatus.documents && (
              <div className="flex items-center text-red-500">
                <XMarkIcon className="h-4" />
                <p className="text-sm font-semibold">
                  En attente d'informations manquantes
                </p>
              </div>
            )}
          </div>
        </div>
        <div>
          <button
            className="text-greenDK flex items-end"
            onClick={() => alert('Show Mandat')}
          >
            <ChevronRightIcon className="h-5" />
            <p className="text-sm underline">Voir le mandat</p>
          </button>
        </div>
      </div>

      <div className="flex w-full flex-row justify-between gap-5">
        <div className="border-lightGrayDK flex flex-col justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold">Information sur le logement</p>
            <AdminInfosStatusBadge infosStatus={infosStatus} />
          </div>

          {/* {!infosStatus.documents && (
            <div className="text-sm">
              <p>Veuillez completer vos informations pour permettre la mise en location</p>
            </div>
          )} */}

          <Link
            href={`/admin/dashboard/properties/${property.property_id}`}
            className="text-sm"
          >
            <button className="bg-greenDK w-full rounded-full px-4 py-2 text-white">
              Voir les informations
            </button>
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
  );
}
