import { getApplicationsByProperty } from "@/services/admin/application-service";
import { AdminApplicationsPage } from "./admin-applications-page";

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
