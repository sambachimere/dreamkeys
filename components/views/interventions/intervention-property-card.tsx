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
        "intervention-property-card group grid cursor-pointer grid-cols-[2fr_20fr_20fr_7fr] items-center justify-items-center gap-4 border-y py-4",
        "hover:text-pinkDK",
      )}
      onClick={handleCardClick}
    >
      <Checkbox
        className={cn("border-gray-400", "group-hover:border-pinkDK group-hover:bg-pinkDK group-hover:bg-opacity-50")}
        checked={isSelected}
      />

      <div className="property-highlight grid h-full w-full grid-cols-[2fr_3fr] items-center gap-4">
        {property.property_photos?.[0] ? (
          <img
            src={propertiesServiceClient.getPropertyMediaSrc(property.property_photos?.[0] as PropertyMedia)}
            alt={property.address}
            className="h-full rounded-xl object-cover"
          />
        ) : (
          <div className="flex h-24 flex-col items-center gap-2 rounded-xl border p-2 text-center">
            <Cog6ToothIcon className="h-full text-gray-500 group-hover:text-pinkDK" />
            <h3 className="text-xs">Annonce en cours de création par DreamKeys</h3>
          </div>
        )}
        <p className="text-md font-bold">{property.webpage_title}</p>
      </div>

      <p className="property-adress text-center">{property.address}</p>

      <p className="property-surface-price text-center">{`${property.surface}m² - ${property.rent}€`}</p>
    </div>
  );
}
