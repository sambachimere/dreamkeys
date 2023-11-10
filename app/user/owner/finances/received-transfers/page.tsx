import { getSession } from "@/services/server/auth-service";
import { getOwnerGains } from "@/services/server/payments-service";
import { OwnerReceivedTransfers } from "./owner-received-transfers";

export default async function Page() {
  const session = await getSession();
  const ownerGains = await getOwnerGains({ ownerId: session.user.id });

  return (
    <div className="m-4">
      <OwnerReceivedTransfers gains={ownerGains} />
    </div>
  );
}
