"use client";

import { AdminSmallPropertyCard } from "@/components/views/properties/admin/admin-small-property-card";
import { Separator } from "@/components/ui/separator";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";

export type AdminPropertiesPageProps = {
  properties: PropertiesWithAllRelations[];
};
export const AdminPropertiesPage = ({ properties }: AdminPropertiesPageProps) => {
  const sortedProperties = properties.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  const [unpublishedProperties, publishedProperties] = sortedProperties.reduce(
    (acc, property) => {
      if (!property.published) {
        acc[0].push(property);
      } else {
        acc[1].push(property);
      }
      return acc;
    },
    [[], []] as [PropertiesWithAllRelations[], PropertiesWithAllRelations[]],
  );
  console.log("AdminPropertiesPageProps -> properties: ", properties);

  return (
    <div className="space-y-8 p-4">
      <header className="">
        <h2 className="text-4xl">Logements</h2>
      </header>

      {/* Properties list */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-pinkDK underline">Logements non publiés</h3>

        <div className="grid grid-cols-3 gap-4">
          {unpublishedProperties.map((property) => (
            <AdminSmallPropertyCard key={property.property_id} property={property} />
          ))}
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-pinkDK underline">Logements publiés</h3>

        <div className="grid grid-cols-3 gap-4">
          {publishedProperties.map((property) => (
            <AdminSmallPropertyCard key={property.property_id} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
};
