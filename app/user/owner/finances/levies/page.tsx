import { getSession } from "@/services/server/auth-service";
import { getOwnerSpendings } from "@/services/server/payments-service";
import { OwnerLevies } from "./owner-levies";

export default async function Page() {
  const session = await getSession();
  const ownerSpendings = await getOwnerSpendings({ ownerId: session.user.id });

  return (
    <div className="m-4">
      <OwnerLevies user={session?.user} spendings={ownerSpendings} />
    </div>
  );
}
