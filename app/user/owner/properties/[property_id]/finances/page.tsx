import { getSession } from "@/services/server/auth-service";
import { PropertyFinances } from "./property-finance";
import { getAllPaymentsByPropertyId } from "@/services/server/payments-service";

export default async function Page({ params }) {
  const session = await getSession();

  const allPaymentsByProperty = await getAllPaymentsByPropertyId({ propertyId: params.property_id });

  return <PropertyFinances allPaymentsByProperty={allPaymentsByProperty} />;
}
