import { getPropertiesByIdWithAllRelations, getMandateByPropertyId } from "@/services/admin/properties-service";
import { getSignatoriesByMandateId } from "@/services/admin/signatories-service";
import { getSession } from "@/services/server/auth-service";
import { AdminSupportingDocuments } from "./admin-supporting-documents";

export default async function Page({ params }) {
  const session = await getSession();

  const propertyId = params.property_id;

  const property = await getPropertiesByIdWithAllRelations({ propertyId });

  if (!property) {
    return <div>Property not found</div>;
  }

  const mandate = await getMandateByPropertyId({ propertyId });
  // console.log("mandate", mandate);

  let signatories = null;
  if (mandate) {
    // console.log("tyring to fetch signatories: ", mandate);
    signatories = await getSignatoriesByMandateId({ mandateId: mandate.id });
    // console.log("signatories", signatories);
  }

  return <AdminSupportingDocuments propertyId={propertyId} session={session} property={property} />;
}
