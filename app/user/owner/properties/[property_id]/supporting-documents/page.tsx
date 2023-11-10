import { getSession } from "@/services/server/auth-service";
import { getUserPropertyByIdWithAllRelations } from "@/services/server/properties-service";
import { SupportingDocuments } from "./supporting-documents";

export default async function Page({ params }) {
  const session = await getSession();

  // console.log("/user/owner/properties/[property_id]", params);

  const property = await getUserPropertyByIdWithAllRelations({
    propertyId: Number(params.property_id),
    userId: session.user.id,
  });

  return <SupportingDocuments property={property} session={session} />;
}
