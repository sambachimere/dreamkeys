import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { getUserPropertyByIdWithAllRelations } from "@/services/server/properties-service";
import { SupportingDocuments } from "./supporting-documents";

export default async function Page({ params }: { params: { property_id: string } }) {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const property = await getUserPropertyByIdWithAllRelations({
    propertyId: Number(params.property_id),
    userId: session.user.id,
  }).catch(() => null);

  return <SupportingDocuments property={property} session={session} />;
}
