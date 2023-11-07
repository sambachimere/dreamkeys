import { getSession } from "@/services/server/auth-service";
import {
  getPropertiesByIdWithAllRelations,
  getMandateByPropertyId,
  getProfileByUserId,
  getSignatoriesByMandateId,
  getAllPaymentsByPropertyId,
  getValidatedApplicationForProperty,
} from "@/app/(admin)/supabase-admin";
import { AdminPropertyDetails } from "./admin-property-details";

export default async function Page({ params }) {
  const session = await getSession();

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

  const payments = await getAllPaymentsByPropertyId({ propertyId });

  let validateApplication = await getValidatedApplicationForProperty({
    propertyId: params.property_id,
    ownerId: profile.profile_id,
  });
  // console.log("admin property details -> validateApplication", validateApplication);

  return (
    <AdminPropertyDetails
      propertyId={params.property_id}
      session={session}
      property={property}
      validatedApplication={validateApplication}
      mandate={mandate}
      profile={profile}
      signatories={signatories}
      payments={payments}
    />
  );
}
