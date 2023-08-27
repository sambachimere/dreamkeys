import { PropertyDetails } from "./PropertyDetails";
import { getSession } from "@/services/AuthService";

export default async function Page({ params }) {
  const session = await getSession();

  return <PropertyDetails propertyId={params.property_id} session={session} />;
}
