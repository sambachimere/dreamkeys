import { redirect } from "next/navigation";
import { getUser } from "@/services/server/auth-service";
import { BankDetailsAndSubscriptions } from "./bank-details-and-subscriptions";
import { manadatesServiceServer } from "@/services/supabase/mandates/mandates-service-server";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";

export default async function Page() {
  const user = await getUser();
  if (!user?.id) {
    redirect("/sign-in");
  }

  let userMandates: any[] = [];
  try {
    userMandates = (await manadatesServiceServer.getMandatesByProfileId({ profileId: user.id })) || [];
  } catch (err) {
    console.warn("[payment-details] failed to load mandates:", err);
  }

  return (
    <ClientSideWrapper>
      <BankDetailsAndSubscriptions mandates={userMandates} />
    </ClientSideWrapper>
  );
}
