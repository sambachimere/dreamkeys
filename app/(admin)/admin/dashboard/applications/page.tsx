// import { getPropertiesWithApplicationsSummaries } from "@/services/admin/application-service";
import { AdminPropertyWithApplicationsCard } from "@/app/(admin)/admin/dashboard/applications/admin-property-with-applications-card";
import { getPropertiesWithAllRelationsFiltered } from "@/services/admin/properties-service";

export default async function Page() {
  // const propertiesWithApplicationsSummaries = await getPropertiesWithApplicationsSummaries();
  const propertiesWithAllRelations = await getPropertiesWithAllRelationsFiltered();

  return (
    <div className="p-4">
      <header className="">
        <h2 className="text-4xl">Candidatures</h2>
      </header>

      {/* Properties list */}
      <div className="flex flex-col gap-4 py-8">
        {propertiesWithAllRelations.length === 0 ? (
          <div className="mb-8 rounded-md border-l-8 border-greenDK p-4 shadow-shadowDK">
            <h2 className="text-md">Aucunes candidatures en cours.</h2>
          </div>
        ) : (
          propertiesWithAllRelations.map((propertyWithApplication) => (
            <AdminPropertyWithApplicationsCard
              key={propertyWithApplication.property_id}
              property={propertyWithApplication}
            />
          ))
        )}
      </div>
    </div>
  );
}
