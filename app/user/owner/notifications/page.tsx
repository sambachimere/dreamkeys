import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/formatters";
import { formatDate } from "@/lib/utils";
import { NotificationsPage } from "./NotificationsPage";

export default async function Page() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const supabase = createClient();

  const [{ data: payments }, { data: interventions }, { data: properties }] = await Promise.all([
    supabase
      .from("payments")
      .select("payment_id, amount, type, date, note")
      .eq("receiver", session.user.id)
      .order("date", { ascending: false })
      .limit(5),
    supabase
      .from("interventions")
      .select("intervention_id, cause, intervention_status, created_at, properties!inner(address, owner_id)")
      .eq("properties.owner_id", session.user.id)
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("properties")
      .select("property_id, address, webpage_title, created_at")
      .eq("owner_id", session.user.id)
      .order("created_at", { ascending: false }),
  ]);

  const formatInterventionStatus = (status: boolean | null | undefined) => {
    if (status === true) return "Terminée";
    if (status === false) return "Annulée";
    return "En cours";
  };

  const notifications = [
    ...(interventions || []).map((item: any) => ({
      id: `int-${item.intervention_id}`,
      category: "intervention" as const,
      title: `Intervention : ${item.cause || "Demande technique"}`,
      subtitle: `${item.properties?.address || "Votre logement"} · Statut : ${formatInterventionStatus(item.intervention_status)}`,
      href: `/user/owner/interventions/${item.intervention_id}`,
      dateLabel: item.created_at ? formatDate(item.created_at) : "",
    })),
    ...(payments || []).map((p: any) => ({
      id: `pay-${p.payment_id}`,
      category: "payment" as const,
      title: `Virement reçu : +${formatCurrency(Math.abs(Number(p.amount) || 0))}`,
      subtitle: p.note || p.type || "Encaissement locatif",
      href: "/user/owner/finances/received-transfers",
      dateLabel: p.date ? formatDate(p.date) : "",
    })),
    ...(properties || []).slice(0, 2).map((prop: any) => ({
      id: `prop-${prop.property_id}`,
      category: "application" as const,
      title: `Suivi du logement : ${prop.webpage_title || prop.address}`,
      subtitle: prop.address,
      href: `/user/owner/properties/${prop.property_id}`,
      dateLabel: prop.created_at ? formatDate(prop.created_at) : "",
    })),
  ];

  return <NotificationsPage notifications={notifications} />;
}
