import { getSession } from "@/services/server/auth-service";
import {
  getPropertiesByIdWithAllRelations,
  getMandateByPropertyId,
  getProfileByUserId,
  getSignatoriesByMandateId,
} from "@/app/(admin)/supabase-admin";
import { AdminPropertyWebpage } from "./admin-property-webpage";

export default async function Page({ params }) {
  const propertyId = params.property_id;

  const property = await getPropertiesByIdWithAllRelations({ propertyId });

  if (!property) {
    return <div>Property not found</div>;
  }

  const profile = await getProfileByUserId({ userId: property?.owner_id });
  // console.log("profile", profile);

  const mandate = await getMandateByPropertyId({ propertyId });
  // console.log("mandate", mandate);

  let signatories = null;
  if (mandate) {
    // console.log("tyring to fetch signatories: ", mandate);
    signatories = await getSignatoriesByMandateId({ mandateId: mandate.id });
    // console.log("signatories", signatories);
  }

  return <AdminPropertyWebpage propertyId={propertyId} property={property} />;
}
