'use client';

import {
  getPropertyMediaSrc,
  Properties,
} from '@/services/client/properties-service';
import { PropertyFurnitures } from '@/types/database/Properties/PropertyFurnitures';
import { PropertyMedia } from '@/types/database/Properties/property-medias/PropertyMedia';
import { classNames } from '@/lib/classNames';
import { initI18n } from '@/i18n/i18n';
import { LatLngExpression } from 'leaflet';
import { useTranslation } from 'react-i18next';
import { CustomSwiper } from '@/components/ui/custom/custom-swiper';
import { TSXMarker } from '@/components/ui/custom/map/tsx-marker';

initI18n();

export type CustomMarkerProps = {
  showDetails: boolean;
  position: LatLngExpression;
  property?: Properties['Row'];
  onClick?: (e: L.LeafletMouseEvent) => void;
};
export function CustomMarker({
  position,
  showDetails,
  property,
  onClick,
}: CustomMarkerProps) {
  return (
    <TSXMarker
      position={position}
      eventHandlers={{
        click: (e) => {
          onClick?.(e);
        },
      }}
    >
      {showDetails ? ( //
        <MarkerPropertyDetails property={property} />
      ) : (
        <MarkerPropertyNoDetails property={property} />
      )}
    </TSXMarker>
  );
}

export type MarkerPropertyNoDetailsProps = {
  property: Properties['Row'];
};
export function MarkerPropertyNoDetails({
  property,
}: MarkerPropertyNoDetailsProps) {
  return (
    <div
      className={classNames(
        'absolute left-0 top-0 flex h-[27px] w-fit -translate-x-1/2 -translate-y-full items-center justify-center p-2',
        'text-greenDK shadow-shadowDK rounded bg-white text-lg',
      )}
    >
      <p className="z-10 whitespace-nowrap text-sm font-light">
        {property.rent} €
      </p>
      <span className="absolute -bottom-[7px] z-0 h-4 w-4 rotate-45 bg-white"></span>
    </div>
  );
}

export type MarkerPropertyDetailsProps = {
  children?: React.ReactNode;
  property: Properties['Row'];
};
export function MarkerPropertyDetails({
  children,
  property,
}: MarkerPropertyDetailsProps) {
  const { t } = useTranslation();

  return (
    <div className="absolute left-0 top-0 flex h-[30px] w-[70px] -translate-x-1/2 -translate-y-full items-center justify-center">
      <div
        className={classNames(
          `absolute bottom-0 left-1/2 h-[260px] w-[270px] -translate-x-1/2`,
          'shadow-shadowDK grid grid-rows-[2fr_1fr] overflow-hidden rounded-lg bg-white',
        )}
      >
        <div className={classNames(`flex aspect-[10/7] w-[270px]`)}>
          <CustomSwiper
            className={`w-[270px]`}
            imagesPath={property.property_medias.map((media: PropertyMedia) =>
              getPropertyMediaSrc(media),
            )}
          />
        </div>

        <div className="flex h-full w-full flex-col justify-between px-3 py-2">
          <h4 className="text-grayDK">{property.address}</h4>
          <div>
            <p className="text-greenDK font-semibold">
              {property.rent}&nbsp;€&nbsp;cc - {property.surface}&nbsp;m²
            </p>
            <div className="flex items-center gap-2 ">
              <p>{property.number_of_rooms} pièces</p>
              <span className="bg-grayDK rounded-full p-[3px]"></span>
              <p>
                {property.furnished
                  ? t(property.furnished)
                  : t(PropertyFurnitures.NOT_FURNISHED)}
              </p>
              <span className="bg-grayDK rounded-full p-[3px]"></span>
              <p>
                {property.floor_nb === 0 //
                  ? 'RDC'
                  : `${property.floor_nb}e étage`}
              </p>
            </div>
          </div>
        </div>
      </div>
      <span className="absolute -bottom-[7px] z-0 h-4 w-4 rotate-45 bg-white"></span>
    </div>
  );
}
