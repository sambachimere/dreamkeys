import { AdminPropertyWithApplicationsCard } from "@/app/(admin)/admin/dashboard/applications/admin-property-with-applications-card";
import { getPropertiesWithAllRelationsFiltered } from "@/services/admin/properties-service";

export const dynamic = "force-dynamic";

export default async function Page() {
  const propertiesWithAllRelations = await getPropertiesWithAllRelationsFiltered();

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="space-y-1 border-b border-slate-200/80 pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Candidatures</h1>
        <p className="text-sm text-slate-500">
          Examinez les dossiers locataires vérifiés et arbitrez les candidatures par logement.
        </p>
      </header>

      <div className="flex flex-col gap-5">
        {propertiesWithAllRelations.length === 0 ? (
          <div className="rounded-xl border border-slate-200/80 bg-white p-10 text-center shadow-surface">
            <p className="text-sm font-medium text-slate-600">Aucune candidature en cours.</p>
          </div>
        ) : (
          propertiesWithAllRelations.map((propertyWithApplication) => (
            <AdminPropertyWithApplicationsCard
              key={propertyWithApplication.property_id}
              property={propertyWithApplication}
            />
          ))
        )}
      </div>
    </div>
  );
}
