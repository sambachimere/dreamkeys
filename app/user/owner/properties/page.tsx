import { redirect } from "next/navigation";

import { PropertiesPage } from "./PropertiesPage";
import { getSession } from "@/services/AuthService";

import { getUserPropertiesWithAllRelations } from "@/services/PropertiesService";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return;
  }

  const _properties = await getUserPropertiesWithAllRelations({ userId: session.user.id });

  if (!_properties) {
    return;
  }

  if (_properties?.length === 1) {
    redirect(`/user/owner/properties/${_properties[0].property_id}`);
  }

  return <PropertiesPage session={session} />;
}
