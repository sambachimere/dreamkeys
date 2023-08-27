import { TransferPage } from "./TransferPage";
import { getSession } from "@/services/AuthService";

export default async function Page({ params }) {
  const session = await getSession();

  return <TransferPage propertyId={params.property_id} session={session} />;
}
