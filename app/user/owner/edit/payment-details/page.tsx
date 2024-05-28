import { getUser } from "@/services/server/auth-service";
import { BankDetailsAndSubscriptions } from "./bank-details-and-subscriptions";
import { manadatesServiceServer } from "@/services/supabase/mandates/mandates-service-server";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";

export default async function Page() {
  const user = await getUser();
  const userMandates = await manadatesServiceServer.getMandatesByProfileId({ profileId: user.id });

  return (
    <ClientSideWrapper>
      <BankDetailsAndSubscriptions mandates={userMandates} />
    </ClientSideWrapper>
  );
}
