"use client";

import { getPropertyMediaSrc, Properties } from "@/services/client/properties-service";
import { PropertyFurnitures } from "@/types/database/Properties/PropertyFurnitures";
import { cn } from "@/lib/utils";
import { initI18n } from "@/i18n/i18n";
import { Icon, LatLngExpression } from "leaflet";
import { useTranslation } from "react-i18next";
import { CustomSwiper } from "@/components/ui/custom/custom-swiper";
import { TSXMarker } from "@/components/ui/custom/map/tsx-marker";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import Link from "next/link";

initI18n();

// const iconHome = new Icon({
//   iconUrl: "/icons/map/home-icon.png",
//   iconAnchor: null,
//   popupAnchor: null,
//   shadowUrl: null,
//   shadowSize: null,
//   shadowAnchor: null,
//   iconSize: [32, 32],
// });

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
      className={cn(
        "absolute left-0 top-0 flex h-[27px] w-fit -translate-x-1/2 -translate-y-full items-center justify-center p-2",
        "rounded bg-white text-lg text-pinkDK shadow-shadowDK",
      )}
    >
      <p className="z-10 whitespace-nowrap text-sm">{property.rent} €</p>
      <span className="absolute -bottom-[7px] z-0 h-4 w-4 rotate-45 bg-white"></span>
    </div>
  );
}

export type MarkerPropertyDetailsProps = {
  property: Properties["Row"];
  showPhotos?: boolean;
};
export function MarkerPropertyDetails({ property, showPhotos = false }: MarkerPropertyDetailsProps) {
  const { t } = useTranslation();

  return (
    <div className="h-fit">
      <div className="absolute bottom-4 left-0 flex h-[30px] w-[70px] -translate-x-1/2 -translate-y-full items-center justify-center">
        <div
          className={cn(
            showPhotos ? "h-[260px] w-[270px]" : "h-[85px] w-[270px]",
            "absolute bottom-0 left-1/2 -translate-x-1/2",
            "grid grid-rows-[2fr_1fr] overflow-hidden rounded-lg bg-white shadow-shadowDK",
          )}
        >
          {showPhotos && (
            <div className={cn(`flex aspect-[10/7] w-[270px]`)}>
              <CustomSwiper
                className={`w-[270px]`}
                imagesPath={property.property_photos.map((media: PropertyPhoto) => getPropertyMediaSrc(media))}
                // imagesPath={propertyPhotos.map((media: PublicMediaFile) => media.url)}
              />
            </div>
          )}

          <Link href={`/appartements/${property.webpage_slug}`}>
            <div className="flex h-full w-full flex-col justify-between px-3 py-2">
              <header className="h-full">
                <h4 className="font-semibold text-darkGrayDK">{property.address}</h4>
              </header>
              <div>
                <p className="font-semibold text-pinkDK">
                  {property.rent}&nbsp;€&nbsp;cc - {property.surface}&nbsp;m²
                </p>
                <div className="flex items-center gap-2 text-black">
                  <p>{property.number_of_rooms} pièces</p>
                  <span className="rounded-full bg-grayDK p-[3px]"></span>
                  <p>{property.furnished ? t(property.furnished) : t(PropertyFurnitures.NOT_FURNISHED)}</p>
                  <span className="rounded-full bg-grayDK p-[3px]"></span>
                  <p>
                    {property.floor_nb === 0 //
                      ? "RDC"
                      : `${property.floor_nb}e étage`}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </div>
        <span className="absolute -bottom-1/2 z-0 h-4 w-4 -translate-y-1/2 rotate-45 rounded-[2px] bg-white"></span>
      </div>
      <img src="/icons/map/home-icon.png" alt="" className="absolute -left-4 bottom-0 z-10 aspect-square h-8 w-8" />
    </div>
  );
}
