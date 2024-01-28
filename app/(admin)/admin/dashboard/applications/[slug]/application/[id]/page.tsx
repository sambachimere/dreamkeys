import Link from "next/link";
import { getApplicationById } from "@/services/admin/application-service";
import { AdminApplicationCard } from "@/app/(admin)/components/admin-application-card";

export default async function Page({ params }) {
  // console.log("params", params);

  // const applicationsByProperty = await getApplicationsByProperty({ webpageSlug: params.slug });

  const application = (await getApplicationById({ applicationId: Number(params.id) })) as any;

  console.log("/admin/dashboard/applications/[slug]/application/[id] -> application: ", application);

  const propertyAddress = application?.property_address;
  const propertySurface = application?.property_surface;
  const propertyRent = application?.property_rent;

  // console.log("applicationsByProperty", applicationsByProperty);
  // console.log("tennants", currentApplication?.tenants);
  // console.log("guarantors", currentApplication?.guarantors);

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

      <AdminApplicationCard application={application} params={params} />
    </div>
  );
}
