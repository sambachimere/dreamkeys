import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getInterventionStatusInfo } from "@/lib/intervention-status";
import { formatDate } from "@/lib/utils";
import { AdminNotificationsPage } from "./admin-notifications-page";

export default async function Page() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const [{ data: applications }, { data: interventions }] = await Promise.all([
    supabaseAdmin
      .from("applications")
      .select("application_id, name, status, created_at, properties(address, webpage_slug)")
      .order("created_at", { ascending: false })
      .limit(8),
    supabaseAdmin
      .from("interventions")
      .select(
        "intervention_id, cause, review_status, quotation_status, quotation_owner_validation, intervention_datetime, intervention_status, intervention_bill_path, intervention_bill_status, payment_status, created_at, properties(address)",
      )
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const formatApplicationStatus = (status: string | null | undefined) => {
    switch (status) {
      case "CONFIRMED":
        return "Bail confirmé";
      case "VALIDATED":
        return "Validée";
      case "PENDING":
        return "En attente";
      case "REFUSED":
        return "Refusée";
      case "CANCELLED":
        return "Annulée";
      default:
        return "En attente";
    }
  };

  const notifications = [
    ...(applications || []).map((app: any) => ({
      id: `app-${app.application_id}`,
      category: "application" as const,
      title: `Candidature : ${app.name || "Dossier locataire"} (${formatApplicationStatus(app.status)})`,
      subtitle: app.properties?.address || "Logement DreamKeys",
      href: app.properties?.webpage_slug
        ? `/admin/dashboard/applications/${app.properties.webpage_slug}/application/${app.application_id}`
        : "/admin/dashboard/applications",
      dateLabel: app.created_at ? formatDate(app.created_at) : "",
    })),
    ...(interventions || []).map((item: any) => {
      const statusInfo = getInterventionStatusInfo(item);
      return {
        id: `int-${item.intervention_id}`,
        category: "intervention" as const,
        title: `Intervention : ${item.cause || "Demande technique"}`,
        subtitle: `${item.properties?.address || "Logement"} · ${statusInfo.label}`,
        href: `/admin/dashboard/interventions/${item.intervention_id}`,
        dateLabel: item.created_at ? formatDate(item.created_at) : "",
      };
    }),
  ];

  return <AdminNotificationsPage notifications={notifications} />;
}
