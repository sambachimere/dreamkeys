import { getPropertyById } from "@/app/(admin)/supabase-admin";
import { AdminPropertyWebpage } from "./admin-property-webpage";

export default async function Page({ params }) {
  const property = await getPropertyById({ propertyId: params.property_id });

  // console.log("/admin/dashboard/[property_id]/webpage property", property);

  if (!property) {
    return <div>Property not found</div>;
  }

  return <AdminPropertyWebpage property={property} />;
}
