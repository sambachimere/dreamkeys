"use client";

import { AdminSmallPropertyCard } from "@/components/views/properties/admin/admin-small-property-card";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";

export type AdminPropertiesPageProps = {
  properties: PropertiesWithAllRelations[];
};
export const AdminPropertiesPage = ({ properties }: AdminPropertiesPageProps) => {
  const [publishedProperties, unpublishedProperties] = properties.reduce(
    (acc, property) => {
      if (property.published) {
        acc[0].push(property);
      } else {
        acc[1].push(property);
      }
      return acc;
    },
    [[], []] as [PropertiesWithAllRelations[], PropertiesWithAllRelations[]],
  );

  return (
    <div className="p-4">
      <header className="mb-8">
        <h2 className="text-4xl">Logements</h2>
      </header>

      {/* Properties list */}
      <h3>Logements publiés</h3>
      <div className="grid grid-cols-3 gap-4 py-8">
        {publishedProperties.map((property) => (
          <AdminSmallPropertyCard key={property.property_id} property={property} />
        ))}
      </div>

      <h3>Logements non-publiés</h3>
      <div className="grid grid-cols-3 gap-4 py-8">
        {unpublishedProperties.map((property) => (
          <AdminSmallPropertyCard key={property.property_id} property={property} />
        ))}
      </div>
    </div>
  );
};
