import Link from 'next/link';

import { AdminApplicationCard } from '@/components/views/applications/admin/admin-application-card';

import { getApplicationById } from '@/services/admin/application-service';

export default async function Page({ params }) {
  // console.log("params", params);

  const application = (await getApplicationById({
    applicationId: Number(params.id),
  })) as any;

  // console.log("/admin/dashboard/applications/[slug]/application/[id] -> application: ", application);

  const propertyAddress = application?.property_address;
  const propertySurface = application?.property_surface;
  const propertyRent = application?.property_rent;

  // console.log("applicationsByProperty", applicationsByProperty);
  // console.log("tennants", currentApplication?.tenants);
  // console.log("guarantors", currentApplication?.guarantors);

  return (
    <div className="flex flex-col gap-10 p-4">
      <header className="flex flex-col gap-4">
        <Link
          href="/admin/dashboard/applications"
          className="text-grayDK text-lg"
        >
          ← Revenir aux propriétés avec candidatures
        </Link>
        <h2 className="text-4xl">Candidatures</h2>
        <div className="text-greenDK flex items-center gap-2 text-xl">
          <h3>{propertyAddress}</h3> - <h3>{propertySurface}m2</h3> -{' '}
          <h3>{propertyRent}€</h3>
        </div>
      </header>

      <AdminApplicationCard application={application} params={params} />
    </div>
  );
}
