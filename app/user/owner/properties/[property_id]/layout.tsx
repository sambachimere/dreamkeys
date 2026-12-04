import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { PropertyLayout } from "./property-layout";
import {
  getUserPropertiesWithAllRelations,
  getUserPropertyByIdWithAllRelations,
} from "@/services/server/properties-service";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { property_id: string };
}) {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const propertyId = Number(params.property_id);
  if (Number.isNaN(propertyId)) {
    redirect("/user/owner/properties");
  }

  const properties = (await getUserPropertiesWithAllRelations({ userId: session.user.id }).catch(() => [])) || [];

  const property = await getUserPropertyByIdWithAllRelations({
    propertyId,
    userId: session.user.id,
  }).catch(() => null);

  if (!property) {
    return (
      <div className="mx-auto max-w-2xl p-8 text-center">
        <h1 className="font-serif text-2xl font-medium text-darkBlueDK">Bien introuvable</h1>
        <p className="mt-2 text-sm text-slate-600">
          Ce logement n&apos;existe pas ou n&apos;est pas rattaché à votre compte propriétaire.
        </p>
        <Link
          href="/user/owner/properties"
          className="mt-6 inline-flex rounded-full bg-darkBlueDK px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
        >
          Retour à mes biens
        </Link>
      </div>
    );
  }

  return (
    <PropertyLayout properties={properties} property={property}>
      {children}
    </PropertyLayout>
  );
}
