import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { OwnerFooterNavigation } from "@/components/views/owner/owner-footer-navigation";
import { getSession } from "@/services/server/auth-service";
import { redirect } from "next/navigation";

export type TenantSearchLayoutProps = {
  children?: React.ReactNode; // will be a page or nested layout
};
export default async function TenantSearchLayout({ children }: TenantSearchLayoutProps) {
  const session = await getSession();

  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  return (
    <div className="tenant-search-layout">
      <ClientSideWrapper>{children}</ClientSideWrapper>

      {/* TODO move into an owner root layout component instead */}
      <div className="mx-5 mt-5 border-t py-5 lg:mx-10 lg:mt-10 lg:py-10">
        <OwnerFooterNavigation />
      </div>
    </div>
  );
}
