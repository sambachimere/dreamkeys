import { getProfileByUserId } from "@/services/admin/profile-service";
import {
  getPropertiesByIdWithAllRelations,
  getMandateByPropertyId,
  getAllPaymentsByPropertyId,
} from "@/services/admin/properties-service";
import { getSignatoriesByMandateId } from "@/services/admin/signatories-service";
import { getValidatedApplicationForProperty } from "@/services/server/application-service";
import { getSession } from "@/services/server/auth-service";
import { AdminPropertyFinances } from "./admin-property-finance";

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

  let validatedApplication = await getValidatedApplicationForProperty({
    propertyId: params.property_id,
    ownerId: profile.profile_id,
  });
  // console.log("admin property details -> validateApplication", validateApplication);

  return (
    <AdminPropertyFinances
      session={session}
      profile={profile}
      property={property}
      payments={payments}
      validatedApplication={validatedApplication}
      mandate={mandate}
    />
  );
}
