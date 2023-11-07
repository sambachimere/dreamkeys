import { getOwnerGains, getOwnerSpendings } from "@/services/server/payments-service";
import { FinancePage } from "./finance-page";
import { getSession } from "@/services/server/auth-service";

export default async function Page({ params }) {
  const session = await getSession();

  const ownerGains = await getOwnerGains({ ownerId: session.user.id });
  const ownerSpendings = await getOwnerSpendings({ ownerId: session.user.id });

  return <FinancePage session={session} ownerGains={ownerGains} ownerSpendings={ownerSpendings} />;
}
