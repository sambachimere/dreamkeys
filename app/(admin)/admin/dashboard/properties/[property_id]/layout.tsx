import Link from "next/link";
import { AdminPropertyLayout } from "@/app/(admin)/admin/dashboard/properties/[property_id]/admin-property-layout";
import { getPropertiesByIdWithAllRelations } from "@/services/admin/properties-service";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { property_id: string };
}) {
  const propertyId = Number(params.property_id);
  const property = Number.isNaN(propertyId)
    ? null
    : await getPropertiesByIdWithAllRelations({ propertyId }).catch(() => null);

  if (!property) {
    return (
      <div className="mx-auto max-w-2xl p-8 text-center">
        <h1 className="font-serif text-2xl font-medium text-darkBlueDK">Propriété introuvable</h1>
        <p className="mt-2 text-sm text-slate-600">
          Ce bien n&apos;existe plus ou a été archivé.
        </p>
        <Link
          href="/admin/dashboard/properties"
          className="mt-6 inline-flex rounded-full bg-darkBlueDK px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
        >
          Retour aux propriétés
        </Link>
      </div>
    );
  }

  return <AdminPropertyLayout property={property}>{children}</AdminPropertyLayout>;
}
