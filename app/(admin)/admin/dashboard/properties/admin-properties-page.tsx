"use client";

import { AdminSmallPropertyCard } from "@/components/views/properties/admin/admin-small-property-card";
import { Separator } from "@/components/ui/separator";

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
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-6 lg:px-8">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-pinkDK">Parc immobilier</p>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK">Logements sous gestion</h1>
      </header>

      {unpublishedProperties.length > 0 ? (
        <>
          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              En préparation ({unpublishedProperties.length})
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {unpublishedProperties.map((property) => (
                <AdminSmallPropertyCard key={property.property_id} property={property} />
              ))}
            </div>
          </section>

          <Separator className="bg-stone-200/80" />
        </>
      ) : null}

      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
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
