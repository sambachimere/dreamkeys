import { getSession } from "@/services/server/auth-service";
import { Appartement } from "./appartement";
import { getPropertyBySlug } from "@/services/client/PropertiesService";
import { getUserTenantFile } from "@/services/client/TenantFilesService";
import { getUserApplicationForProperty } from "@/services/client/ApplicationService";
import { getCurrentProfile } from "@/services/server/profile-service";

export const dynamic = "force-dynamic";

export default async function Page({ params }) {
  const session = await getSession();

  const property = await getPropertyBySlug(params.address);
  const tenantFile = session?.user?.id ? await getUserTenantFile({ userId: session.user.id }) : null;

  // if (!tenantFile) return;
  const application = await getUserApplicationForProperty({
    propertyId: property?.property_id,
    tenantFileId: tenantFile?.tenant_file_id,
  });

  // let application = null;
  // if (tenantFile) {
  //   application = await getUserApplicationForProperty({
  //     propertyId: property?.property_id,
  //     tenantFileId: tenantFile?.tenant_file_id,
  //   });
  // }

  // console.log("Appartement -> application", application);

  return <Appartement session={session} property={property} tenantFile={tenantFile} application={application} />;
}
