import { getPropertyById } from "@/app/(admin)/supabase-admin";
// import { getPropertyById } from "@/services/server/properties-service";
import { AdminPropertyWebpage } from "./admin-property-webpage";

export default async function Page({ params }) {
  const property = await getPropertyById({ propertyId: params.property_id });

  console.log("/admin/dashboard/[property_id]/webpage property", property);

  return <AdminPropertyWebpage property={property} />;
}
