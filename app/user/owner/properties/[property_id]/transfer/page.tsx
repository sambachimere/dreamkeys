import { TransferPage } from "./transfer-page";
import { getSession } from "@/services/server/auth-service";

export default async function Page({ params }) {
  const session = await getSession();

  return <TransferPage propertyId={params.property_id} session={session} />;
}
