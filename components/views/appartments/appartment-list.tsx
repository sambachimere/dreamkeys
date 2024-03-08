'use client';

import {
  getPropertyMediaSrc,
  Properties,
} from '@/services/client/properties-service';
import { PropertyMedia } from '@/types/database/Properties/property-medias/PropertyMedia';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PropertiesSortBy } from '@/types/core/Properties/PropertiesSortBy';
import { useState } from 'react';
import { initI18n } from '@/i18n/i18n';
import { useTranslation } from 'react-i18next';
import { PropertyFurnitures } from '@/types/database/Properties/PropertyFurnitures';
import Link from 'next/link';
import { CustomSwiper } from '@/components/ui/custom/custom-swiper';

initI18n();

export type AppartementSearchProps = {
  children?: React.ReactNode;
  properties?: Properties['Row'][];
};
export function AppartmentList({
  children,
  properties,
}: AppartementSearchProps) {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState(PropertiesSortBy.PRICE_ASC);

  /**
   * Compare function for properties depending on current sortBy
   * @param propertyA Properties["Row"]
   * @param propertyB Properties["Row"]
   * @returns number -1, 0, 1
   */
  function _propertiesCompareFn(
    propertyA: Properties['Row'],
    propertyB: Properties['Row'],
  ): number {
    switch (sortBy) {
      case PropertiesSortBy.PRICE_ASC:
        return propertyA.rent - propertyB.rent;
      case PropertiesSortBy.PRICE_DSC:
        return propertyB.rent - propertyA.rent;
      case PropertiesSortBy.SURFACE_ASC:
        return propertyA.surface - propertyB.surface;
      case PropertiesSortBy.SURFACE_DSC:
        return propertyB.surface - propertyA.surface;
      case PropertiesSortBy.PRICE_SURFACE_ASC:
        return (
          propertyA.rent / propertyA.surface -
          propertyB.rent / propertyB.surface
        );
      case PropertiesSortBy.PRICE_SURFACE_DSC:
        return (
          propertyB.rent / propertyB.surface -
          propertyA.rent / propertyA.surface
        );
      default:
        return propertyA.rent - propertyB.rent;
    }
  }

  return (
    <div className="h-full w-full bg-white p-4">
      <header className="mb-4 flex flex-col items-center justify-between gap-2 sm:flex-row">
        <div>
          <h1 className="whitespace-nowrap text-lg font-bold">
            {properties.length} logements disponibles
          </h1>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <p>Trier par : </p>
          <Select
            value={sortBy}
            onValueChange={(value) => {
              setSortBy(value as PropertiesSortBy);
            }}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Selectionner un ordre" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value={PropertiesSortBy.PRICE_ASC}>
                  Loyer croissant
                </SelectItem>
                <SelectItem value={PropertiesSortBy.PRICE_DSC}>
                  Loyer décroissant
                </SelectItem>
                <SelectItem value={PropertiesSortBy.SURFACE_ASC}>
                  Surface croissant
                </SelectItem>
                <SelectItem value={PropertiesSortBy.SURFACE_DSC}>
                  Surface décroissant
                </SelectItem>
                <SelectItem value={PropertiesSortBy.PRICE_SURFACE_ASC}>
                  Prix au m² croissant
                </SelectItem>
                <SelectItem value={PropertiesSortBy.PRICE_SURFACE_DSC}>
                  Prix au m² décroissant
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {properties?.sort(_propertiesCompareFn).map((property) => {
          return (
            <div
              key={property.property_id}
              className="shadow-shadowDK flex flex-col overflow-hidden rounded-xl border bg-white transition-all duration-100 hover:scale-[102%]"
            >
              <div className="aspect-[5/3] w-full">
                <CustomSwiper
                  className="aspect-[5/3] h-full w-full"
                  imagesPath={property?.property_medias?.map(
                    (media: PropertyMedia) => getPropertyMediaSrc(media),
                  )}
                />
              </div>

              <Link
                href={`/appartements/${property.webpage_slug}`}
                className="flex h-full w-full flex-col justify-between px-3 py-2"
              >
                <h4 className="text-grayDK text-sm uppercase">
                  {property.address}
                </h4>
                <div className="text-sm">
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
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
