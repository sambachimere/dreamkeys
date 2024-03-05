import { AdminPropertyGeneral } from "@/app/(admin)/admin/dashboard/properties/[property_id]/admin-property-general";

import { getValidatedApplicationForProperty } from "@/services/admin/application-service";
import { getProfileByUserId } from "@/services/admin/profile-service";
import { getMandateByPropertyId, getPropertiesByIdWithAllRelations } from "@/services/admin/properties-service";
import { getSignatoriesByMandateId } from "@/services/admin/signatories-service";

export default async function Page({ params }) {
  const propertyId = params.property_id;

  // console.log("propertyId", propertyId);

  const property = await getPropertiesByIdWithAllRelations({ propertyId });

  if (!property) {
    return <div>Property not found</div>;
  }

  const profile = await getProfileByUserId({ userId: property?.owner_id });
  // console.log("/admin/dashboard/properties/[property_id] profile", profile);

  const mandate = await getMandateByPropertyId({ propertyId });
  // console.log("mandate", mandate);

  let signatories = null;
  if (mandate) {
    // console.log("tyring to fetch signatories: ", mandate);
    signatories = await getSignatoriesByMandateId({ mandateId: mandate.id });
    // console.log("signatories", signatories);
  }

  let validateApplication = await getValidatedApplicationForProperty({
    propertyId: params.property_id,
    ownerId: profile.profile_id,
  });
  // console.log("admin property details -> validateApplication", validateApplication);

  return (
    <AdminPropertyGeneral
      property={property}
      validatedApplication={validateApplication}
      mandate={mandate}
      profile={profile}
      signatories={signatories}
    />
  );
}
