"use client";

import { OwnerApplicationPropertyCard } from "./owner-application-property-card";

export const OwnerApplicationsPage = ({ propertiesWithApplications }) => {
  return (
    <div className="p-4">
      <header className="">
        <h2 className="text-4xl">Candidatures</h2>
      </header>

      {/* Properties list */}
      <div className="flex flex-col gap-4 py-8">
        {propertiesWithApplications.length === 0 ? (
          <div className="border-l-8 rounded-md shadow-shadowDK mb-8 p-4 border-greenDK">
            <h2 className="text-md">Aucunes candidatures en cours.</h2>
          </div>
        ) : (
          propertiesWithApplications.map((propertyWithApplication) => (
            <OwnerApplicationPropertyCard key={propertyWithApplication.property_id} property={propertyWithApplication} />
          ))
        )}
      </div>
    </div>
  );
};
