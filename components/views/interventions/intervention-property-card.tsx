import Image from "next/image";
import { cn } from "@/lib/utils";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { PropertiesWithAllRelations } from "@/services/supabase/properties/properties-service";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { Checkbox } from "@/components/ui/checkbox";

export type InterventionPropertyCardProps = {
  property: PropertiesWithAllRelations;
  isSelected: boolean;
  onClick?: (params: { propertyId: number }) => void;
};
export function InterventionPropertyCard({ property, isSelected, onClick }: InterventionPropertyCardProps) {
  function handleCardClick() {
    onClick?.({ propertyId: property.property_id });
  }

  return (
    <div
      className={cn(
        // "intervention-property-card group grid cursor-pointer items-center gap-4 border-y py-4 md:grid-cols-[2fr_20fr_20fr_7fr]",
        "intervention-property-card group grid cursor-pointer items-center gap-2 border-y py-4 sm:gap-4 lg:gap-8 xl:grid-cols-[20fr_20fr_7fr]",
        "hover:text-pinkDK",
      )}
      onClick={handleCardClick}
    >
      {/* <Checkbox
        className={cn("border-gray-400", "group-hover:border-pinkDK group-hover:bg-pinkDK group-hover:bg-opacity-50")}
        checked={isSelected}
      /> */}
      <div className="property-highlight flex h-full w-full items-center gap-4 md:gap-8">
        <Checkbox
          className={cn("border-gray-400", "group-hover:border-pinkDK group-hover:bg-pinkDK group-hover:bg-opacity-50")}
          checked={isSelected}
        />
        {property.property_photos?.[0] ? (
          <img
            src={propertiesServiceClient.getPropertyMediaSrc(property.property_photos?.[0] as PropertyMedia)}
            alt={property.address}
            className="h-24 w-28 min-w-28 rounded-xl object-cover md:h-28 md:w-36 md:min-w-36"
          />
        ) : (
          <div className="flex h-24 w-28 min-w-28 flex-col items-center gap-2 rounded-xl border p-2 text-center md:h-28 md:w-36 md:min-w-36">
            <Cog6ToothIcon className="h-full text-gray-500 group-hover:text-pinkDK" />
            <h3 className="text-xs">Annonce en cours de création par DreamKeys</h3>
          </div>
        )}
        <p className="hidden text-sm font-semibold md:text-base xl:block">{property.webpage_title}</p>
        <div>
          <p className="property-address text-sm md:text-base xl:hidden">{property.address}</p>
          <p className="property-surface-price text-start text-sm md:text-base xl:hidden xl:text-center">{`${property.surface}m² - ${property.rent}€`}</p>
        </div>
      </div>
      <p className="property-address hidden text-sm md:text-base xl:block">{property.address}</p>
      <p className="property-surface-price hidden text-start text-sm md:text-center md:text-base xl:block">{`${property.surface}m² - ${property.rent}€`}</p>
    </div>
  );
}
