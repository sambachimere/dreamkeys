"use client";

import { getPropertyMediaSrc, Properties } from "@/services/client/properties-service";
import { PropertyFurnitures } from "@/types/database/Properties/PropertyFurnitures";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { classNames } from "@/lib/classNames";
import { initI18n } from "@/i18n/i18n";
import { LatLngExpression } from "leaflet";
import { useTranslation } from "react-i18next";
import { CustomSwiper } from "../CustomSwiper";
import { TSXMarker } from "./TSXMarker";

initI18n();

export type CustomMarkerProps = {
  showDetails: boolean;
  position: LatLngExpression;
  property?: Properties["Row"];
  onClick?: (e: L.LeafletMouseEvent) => void;
};
export function CustomMarker({ position, showDetails, property, onClick }: CustomMarkerProps) {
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
  property: Properties["Row"];
};
export function MarkerPropertyNoDetails({ property }: MarkerPropertyNoDetailsProps) {
  return (
    <div
      className={classNames(
        "h-[27px] w-fit absolute top-0 left-0 -translate-x-1/2 -translate-y-full flex justify-center items-center p-2",
        "text-lg text-greenDK bg-white shadow-shadowDK rounded"
      )}
    >
      <p className="font-light text-sm z-10 whitespace-nowrap">{property.rent} €</p>
      <span className="absolute -bottom-[7px] bg-white w-4 h-4 rotate-45 z-0"></span>
    </div>
  );
}

export type MarkerPropertyDetailsProps = {
  children?: React.ReactNode;
  property: Properties["Row"];
};
export function MarkerPropertyDetails({ children, property }: MarkerPropertyDetailsProps) {
  const { t } = useTranslation();

  return (
    <div className="h-[30px] w-[70px] absolute top-0 left-0 -translate-x-1/2 -translate-y-full flex justify-center items-center">
      <div
        className={classNames(
          `absolute left-1/2 -translate-x-1/2 bottom-0 w-[270px] h-[260px]`,
          "grid grid-rows-[2fr_1fr] bg-white shadow-shadowDK rounded-lg overflow-hidden"
        )}
      >
        <div className={classNames(`flex w-[270px] aspect-[10/7]`)}>
          <CustomSwiper
            className={`w-[270px]`}
            imagesPath={property.property_medias.map((media: PropertyMedia) => getPropertyMediaSrc(media))}
          />
        </div>

        <div className="w-full h-full flex flex-col justify-between px-3 py-2">
          <h4 className="text-grayDK">{property.address}</h4>
          <div>
            <p className="text-greenDK font-semibold">
              {property.rent}&nbsp;€&nbsp;cc - {property.surface}&nbsp;m²
            </p>
            <div className="flex items-center gap-2 ">
              <p>{property.number_of_rooms} pièces</p>
              <span className="p-[3px] bg-grayDK rounded-full"></span>
              <p>{property.furnished ? t(property.furnished) : t(PropertyFurnitures.NOT_FURNISHED)}</p>
              <span className="p-[3px] bg-grayDK rounded-full"></span>
              <p>
                {property.floor_nb === 0 //
                  ? "RDC"
                  : `${property.floor_nb}e étage`}
              </p>
            </div>
          </div>
        </div>
      </div>
      <span className="absolute -bottom-[7px] bg-white w-4 h-4 rotate-45 z-0"></span>
    </div>
  );
}
