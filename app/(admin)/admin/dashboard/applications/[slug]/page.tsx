import { getApplicationsByProperty } from "@/services/admin/application-service";
import Link from "next/link";

import { AdminApplicationCard } from "../../../../components/admin-application-card";

export default async function Page({ params }) {
  const applicationsByProperty = await getApplicationsByProperty({ webpageSlug: params.slug });

  const propertyAddress = applicationsByProperty?.[0]?.property_address;
  const propertySurface = applicationsByProperty?.[0]?.property_surface;
  const propertyRent = applicationsByProperty?.[0]?.property_rent;

  // console.log("applicationsByProperty", applicationsByProperty);
  // console.log("tennants", applicationsByProperty?.[0]?.tenants);
  // console.log("guarantors", applicationsByProperty?.[0]?.guarantors);

  return (
    <div className="flex flex-col gap-10 p-4">
      <header className="flex flex-col gap-4">
        <Link href="/admin/dashboard/applications" className="text-lg text-grayDK">
          ← Revenir aux propriétés avec candidatures
        </Link>
        <h2 className="text-4xl">Candidatures</h2>
        <div className="flex items-center gap-2 text-xl text-greenDK">
          <h3>{propertyAddress}</h3> - <h3>{propertySurface}m2</h3> - <h3>{propertyRent}€</h3>
        </div>
      </header>

      {applicationsByProperty
        .sort((a, b) =>
          a.application_status === "VALIDATED" && b.application_status !== "VALIDATED"
            ? -1
            : b.application_status === "VALIDATED" && a.application_status !== "VALIDATED"
              ? 1
              : 0,
        )
        .map((application) => (
          <AdminApplicationCard key={application.application_id} application={application} params={params} />
        ))}
    </div>
  );
}
