import { AdminPropertyDocuments } from "@/app/(admin)/admin/dashboard/properties/[property_id]/documents/admin-property-documents";

import { getMandateByPropertyId, getPropertiesByIdWithAllRelations } from "@/services/admin/properties-service";
import { getSignatoriesByMandateId } from "@/services/admin/signatories-service";

export default async function Page({ params }) {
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

  return <AdminPropertyDocuments property={property} />;
}
