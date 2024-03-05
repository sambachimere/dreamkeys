import { getPropertyById } from "@/services/admin/properties-service";
import { AdminPropertyWebpage } from "@/app/(admin)/admin/dashboard/properties/[property_id]/webpage/admin-property-webpage";

export default async function Page({ params }) {
  const property = await getPropertyById({ propertyId: params.property_id }).catch(() => null);

  return (
    <div className="">
      <AdminPropertyWebpage property={property} />
    </div>
  );
}
