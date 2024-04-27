import Link from "next/link";

import { getSession } from "@/services/server/auth-service";
import { getApplicationsByPropertyIds, getOwnerApplicationsByProperty } from "@/services/server/application-service";
import { Application } from "./application";
import { redirect } from "next/navigation";
import { AvatarItem } from "@/components/ui/custom/avatar-item";
import { TenantSearchDetailsPage } from "@/app/user/owner/tenant-search/[propertyId]/tenant-search-details-page";

export default async function Page({ params }) {
  const session = await getSession();

  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const currentApplications = await getApplicationsByPropertyIds({ propertyIds: [params.propertyId] });

  return <TenantSearchDetailsPage applications={currentApplications} />;
}
