import { AdminPropertyWithApplicationsCard } from "./admin-property-with-applications-card";
import { getPropertiesWithApplicationsSummaries } from "@/app/(admin)/supabase-admin";

export default async function Page() {
  const propertiesWithApplicationsSummaries = await getPropertiesWithApplicationsSummaries();
  // console.log("propertiesWithApplicationsSummaries", propertiesWithApplicationsSummaries);

  return (
    <div className="p-4">
      <header className="">
        <h2 className="text-4xl">Candidatures</h2>
      </header>

      {/* Properties list */}
      <div className="flex flex-col gap-4 py-8">
        {propertiesWithApplicationsSummaries.length === 0 ? (
          <div className="border-l-8 rounded-md shadow-shadowDK mb-8 p-4 border-greenDK">
            <h2 className="text-md">Aucunes candidatures en cours.</h2>
          </div>
        ) : (
          propertiesWithApplicationsSummaries.map((propertyWithApplication) => (
            <AdminPropertyWithApplicationsCard key={propertyWithApplication.property_id} property={propertyWithApplication} />
          ))
        )}
      </div>
    </div>
  );
}
