import { getSession } from "@/services/server/auth-service";
import { PropertyDetails } from "./property-details";

import { getValidatedApplicationForProperty } from "@/services/server/application-service";
import { getAllPaymentsByPropertyId } from "@/services/server/payments-service";

export default async function Page({ params }) {
  const session = await getSession();

  let validateApplication = await getValidatedApplicationForProperty({
    propertyId: params.property_id,
    ownerId: session.user.id,
  });
  validateApplication = validateApplication?.[0] || null;

  // console.log("validated application", validateApplication);
  // console.log("validated application tenants", validateApplication?.tenants);
  // console.log("validated application guarantors", validateApplication?.guarantors);

  const allPaymentsByProperty = await getAllPaymentsByPropertyId({ propertyId: params.property_id });

  return (
    <PropertyDetails
      propertyId={params.property_id}
      session={session}
      validatedApplication={validateApplication}
      allPaymentsByProperty={allPaymentsByProperty}
    />
  );
}
