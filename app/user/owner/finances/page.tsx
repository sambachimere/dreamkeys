import { FinancePage } from "./FinancePage";
import { getSession } from "@/services/AuthService";

export default async function Page() {
  const session = await getSession();

  return <FinancePage session={session} />;
}
