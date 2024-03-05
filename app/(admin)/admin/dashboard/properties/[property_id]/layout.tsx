import { AdminPropertyLayout } from "@/app/(admin)/admin/dashboard/properties/[property_id]/admin-property-layout";
import { getPropertiesByIdWithAllRelations } from "@/services/admin/properties-service";

export default async function Layout({ children, params }: { children: React.ReactNode; params: any }) {
  const propertyId = Number(params.property_id);
  const property = await getPropertiesByIdWithAllRelations({ propertyId });

  // console.log("/user/owner/properties/[property_id] -> property", property);

  return <AdminPropertyLayout property={property}>{children}</AdminPropertyLayout>;
}
