import Link from "next/link";

import { getSession } from "@/services/server/auth-service";
import { getOwnerApplicationsByProperty } from "@/services/server/application-service";
import { Application } from "./application";

export default async function Page({ params }) {
  const session = await getSession();

  // console.log("params", params);

  const applicationsByProperty = await getOwnerApplicationsByProperty({ webpageSlug: params.slug, ownerId: session.user.id });

  // console.log("applicationsByProperty", applicationsByProperty);

  const currentApplication = applicationsByProperty?.find((application) => application.application_id === Number(params.id));

  // console.log("currentApplication: ", currentApplication);

  const propertyAddress = currentApplication?.property_address;
  const propertySurface = currentApplication?.property_surface;
  const propertyRent = currentApplication?.property_rent;

  // console.log("applicationsByProperty", applicationsByProperty);
  // console.log("tennants", currentApplication?.tenants);
  // console.log("guarantors", currentApplication?.guarantors);

  return (
    <div className="p-4 flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <Link href="/user/owner/tenant-search" className="text-grayDK text-lg">
          ← Revenir aux propriétés avec candidatures
        </Link>
        <h2 className="text-4xl">Candidatures</h2>
        <div className="flex items-center gap-2 text-greenDK text-xl">
          <h3>{propertyAddress}</h3> - <h3>{propertySurface}m2</h3> - <h3>{propertyRent}€</h3>
        </div>
      </header>

      <Application userId={session?.user?.id} application={currentApplication} applicationsByProperty={applicationsByProperty} />
    </div>
  );
}
