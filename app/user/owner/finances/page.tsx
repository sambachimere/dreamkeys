import { getSession } from "@/services/server/auth-service";
import { OwnerSummaryFinances } from "./owner-summary-finances";

export default async function Page({ params }) {
  const session = await getSession();

  return (
    <div className="m-4">
      <OwnerSummaryFinances user={session?.user} />
    </div>
  );
}
