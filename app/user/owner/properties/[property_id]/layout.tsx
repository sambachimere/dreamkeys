import { getSession } from "@/services/server/auth-service";
import { PropertyLayout } from "./property-layout";
import { getUserPropertiesWithAllRelations, getUserPropertyByIdWithAllRelations } from "@/services/server/properties-service";

export default async function Layout({ children, params }: { children: React.ReactNode; params: any }) {
  const session = await getSession();

  // console.log("/user/owner/properties/[property_id]", params);

  const properties = (await getUserPropertiesWithAllRelations({ userId: session.user.id })) || [];

  const property = await getUserPropertyByIdWithAllRelations({
    propertyId: Number(params.property_id),
    userId: session.user.id,
  });

  // console.log("/user/owner/properties/[property_id] -> property", property);

  return (
    <PropertyLayout properties={properties} property={property}>
      {children}
    </PropertyLayout>
  );
}
