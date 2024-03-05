import { AdminSupportingDocuments } from "@/app/(admin)/admin/dashboard/properties/[property_id]/supporting-documents/admin-supporting-documents";

import { getPropertiesByIdWithAllRelations } from "@/services/admin/properties-service";
import { getSession } from "@/services/server/auth-service";

export default async function Page({ params }) {
  const session = await getSession();

  const propertyId = params.property_id;

  const property = await getPropertiesByIdWithAllRelations({ propertyId });

  if (!property) {
    return <div>Property not found</div>;
  }

  return <AdminSupportingDocuments propertyId={propertyId} session={session} property={property} />;
}
