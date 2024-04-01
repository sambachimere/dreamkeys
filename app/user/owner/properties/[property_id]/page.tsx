import { getSession } from '@/services/server/auth-service';
import { PropertyGeneral } from './property-general';

import { getValidatedApplicationForProperty } from '@/services/server/application-service';
import { getUserPropertyByIdWithAllRelations } from '@/services/server/properties-service';

export default async function Page({ params }) {
  const session = await getSession();

  // TODO check - this might be wrong
  let validatedApplication: any = await getValidatedApplicationForProperty({
    propertyId: params.property_id,
    ownerId: session.user.id,
  });
  validatedApplication = validatedApplication?.[0] || null;

  // console.log("validated application", validateApplication);
  // console.log("validated application tenants", validateApplication?.tenants);
  // console.log("validated application guarantors", validateApplication?.guarantors);

  const property = await getUserPropertyByIdWithAllRelations({
    propertyId: Number(params.property_id),
    userId: session.user.id,
  });

  return <PropertyGeneral property={property} validatedApplication={validatedApplication} />;
}
