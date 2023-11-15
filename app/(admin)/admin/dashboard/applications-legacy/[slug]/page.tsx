import { getSession } from "@/services/server/auth-service";
import { AdminApplicationsPage } from "./admin-applications-page";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { getApplicationsByTenantFileId } from "@/services/client/application-service";
import { getApplicationsByProperty } from "@/app/(admin)/supabase-admin";

export default async function Page({ params }) {
  const applications = await getApplicationsByProperty({ webpageSlug: params.slug });

  const propertyInformations = {
    address: applications?.[0]?.property_address,
    surface: applications?.[0]?.property_surface,
    rent: applications?.[0]?.property_rent,
  };

  // console.log("Candidature page -> applications", applications);

  return <AdminApplicationsPage applications={applications} propertyInformations={propertyInformations} />;
}
