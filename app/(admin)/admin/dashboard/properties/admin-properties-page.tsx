"use client";

import { AdminSmallPropertyCard } from "@/components/views/properties/admin/admin-small-property-card";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";

export type AdminPropertiesPageProps = {
  properties: PropertiesWithAllRelations[];
};

export const AdminPropertiesPage = ({ properties = [] }: AdminPropertiesPageProps) => {
  const sortedProperties = [...properties].sort(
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

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="space-y-1 border-b border-slate-200/80 pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Logements sous gestion</h1>
        <p className="text-sm text-slate-500">
          Pilotez les mandats, la conformité des justificatifs et la diffusion des annonces du parc.
        </p>
      </header>

      {unpublishedProperties.length > 0 ? (
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-slate-600">
            En préparation ({unpublishedProperties.length})
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {unpublishedProperties.map((property) => (
              <AdminSmallPropertyCard key={property.property_id} property={property} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-600">
          Logements publiés ({publishedProperties.length})
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {publishedProperties.map((property) => (
            <AdminSmallPropertyCard key={property.property_id} property={property} />
          ))}
        </div>
      </section>
    </div>
  );
};
