import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { InterventionPage } from "./intervention-page";
import { getSession } from "@/services/server/auth-service";

export default async function Page() {
  const session = await getSession();

  return (
    <ClientSideWrapper>
      <InterventionPage session={session} />
    </ClientSideWrapper>
  );
}
