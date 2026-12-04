import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { supabaseAdmin } from "@/lib/supabase/admin";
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
      .select("intervention_id, cause, intervention_status, created_at, properties(address)")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const notifications = [
    ...(applications || []).map((app: any) => ({
      id: `app-${app.application_id}`,
      category: "application" as const,
      title: `Candidature : ${app.name || "Dossier locataire"} (${app.status || "En attente"})`,
      subtitle: app.properties?.address || "Logement DreamKeys",
      href: app.properties?.webpage_slug
        ? `/admin/dashboard/applications/${app.properties.webpage_slug}/application/${app.application_id}`
        : "/admin/dashboard/applications",
      dateLabel: app.created_at ? formatDate(app.created_at) : "",
    })),
    ...(interventions || []).map((item: any) => ({
      id: `int-${item.intervention_id}`,
      category: "intervention" as const,
      title: `Intervention : ${item.cause || "Demande technique"}`,
      subtitle: `${item.properties?.address || "Logement"} · ${item.intervention_status || "Ouverte"}`,
      href: `/admin/dashboard/interventions/${item.intervention_id}`,
      dateLabel: item.created_at ? formatDate(item.created_at) : "",
    })),
  ];

  return <AdminNotificationsPage notifications={notifications} />;
}
