import { AdminPropertyFinances } from "@/app/(admin)/admin/dashboard/properties/[property_id]/finances/admin-property-finance";

import { getProfileByUserId } from "@/services/admin/profile-service";
import {
  getPropertiesByIdWithAllRelations,
  getMandateByPropertyId,
  getAllPaymentsByPropertyId,
} from "@/services/admin/properties-service";
import { getValidatedApplicationForProperty } from "@/services/server/application-service";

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

  const payments = await getAllPaymentsByPropertyId({ propertyId });

  let validatedApplication = await getValidatedApplicationForProperty({
    propertyId: params.property_id,
    ownerId: profile.profile_id,
  });
  // console.log("admin property details -> validateApplication", validateApplication);

  return (
    <AdminPropertyFinances
      profile={profile}
      property={property}
      payments={payments}
      validatedApplication={validatedApplication}
      mandate={mandate}
    />
  );
}
