'use client';

import { AdminSmallPropertyCard } from '@/app/(admin)/components/properties/admin-small-property-card';

export const AdminPropertiesPage = ({ properties }) => {
  return (
    <div className="p-4">
      <header className="mb-8">
        <h2 className="text-4xl">Logements</h2>
      </header>

      {/* Properties list */}
      <div className="grid grid-cols-3 gap-4 py-8">
        {properties.map((property) => (
          <AdminSmallPropertyCard
            key={property.property_id}
            property={property}
          />
        ))}
      </div>
    </div>
  );
};
