import { getSession } from "@/services/server/auth-service";
import {
  getOwnerPropertiesWithApplications,
  getOwnerPropertiesWithApplicationsSummaries,
} from "@/services/server/application-service";
import { OwnerTenantSearchPropertyCard } from "./owner-tenant-search-property-card";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return;
  }

  // const propertiesWithApplications = await getOwnerPropertiesWithApplications({ ownerId: session.user.id });
  // console.log("propertiesWithApplications", propertiesWithApplications);
  const propertiesWithApplicationsSummaries = await getOwnerPropertiesWithApplicationsSummaries({ ownerId: session.user.id });
  // console.log("propertiesWithApplicationsSummaries", propertiesWithApplicationsSummaries);

  return (
    <div className="p-4">
      <header className="">
        <h2 className="text-4xl">Recherche de locataire</h2>
      </header>

      {/* Properties list */}
      <div className="flex flex-col gap-4 py-8">
        {propertiesWithApplicationsSummaries.length === 0 ? (
          <div className="border-l-8 rounded-md shadow-shadowDK mb-8 p-4 border-greenDK">
            <h2 className="text-md">Aucunes candidatures en cours.</h2>
          </div>
        ) : (
          propertiesWithApplicationsSummaries.map((propertyWithApplication) => (
            <OwnerTenantSearchPropertyCard key={propertyWithApplication.property_id} property={propertyWithApplication} />
          ))
        )}
      </div>
    </div>
  );
}
