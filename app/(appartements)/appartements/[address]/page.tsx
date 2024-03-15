import { getSession } from '@/services/server/auth-service';
import { Appartement } from './appartement';
import { getPropertyBySlug } from '@/services/client/properties-service';
import { getUserTenantFile } from '@/services/client/tenant-files-service';
import { getUserApplicationForProperty } from '@/services/client/application-service';
import { getCurrentProfile } from '@/services/server/profile-service';

export const dynamic = 'force-dynamic';

export default async function Page({ params }) {
  const [session, property] = await Promise.all([
    getSession(), //
    getPropertyBySlug(params.address),
  ]);

  const tenantFile = session?.user?.id ? await getUserTenantFile({ userId: session?.user?.id }) : null;

  const application = await getUserApplicationForProperty({
    propertyId: property?.property_id,
    tenantFileId: tenantFile?.tenant_file_id,
  });

  return <Appartement session={session} property={property} tenantFile={tenantFile} application={application} />;
}
