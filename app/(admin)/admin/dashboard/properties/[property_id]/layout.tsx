import { getSession } from "@/services/server/auth-service";
import { AdminPropertyLayout } from "./admin-property-layout";
import { getUserPropertiesWithAllRelations, getUserPropertyByIdWithAllRelations } from "@/services/server/properties-service";
import { getPropertiesByIdWithAllRelations } from "@/app/(admin)/supabase-admin";

export default async function Layout({ children, params }: { children: React.ReactNode; params: any }) {
  const propertyId = Number(params.property_id);
  const property = await getPropertiesByIdWithAllRelations({ propertyId });

  // console.log("/user/owner/properties/[property_id] -> property", property);

  return <AdminPropertyLayout property={property}>{children}</AdminPropertyLayout>;
}
