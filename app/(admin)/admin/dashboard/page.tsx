import { redirect } from "next/navigation";

import { AdminHomePage } from "@/app/(admin)/admin/dashboard/admin-home-page";
import { getSession } from "@/services/server/auth-service";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { usersAdminServiceAdmin } from "@/services/supabase/users-admin/users-admin-service-server";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const isAdmin = await usersAdminServiceAdmin.getIsUserAdmin({ profileId: session.user.id });
  if (!isAdmin) {
    redirect("/user");
  }

  const [propertiesRes, applicationsRes, interventionsRes, tenantFilesRes] = await Promise.all([
    supabaseAdmin
      .from("properties")
      .select("property_id, reference, webpage_title, address, rent, charges, surface, number_of_rooms, furnished, is_rented, published, property_photos, webpage_slug")
      .order("property_id", { ascending: true }),
    supabaseAdmin
      .from("applications")
      .select("application_id, name, status, rental_start_date, created_at, property_id")
      .order("created_at", { ascending: false })
      .limit(8),
    supabaseAdmin
      .from("interventions")
      .select("intervention_id, intervention_type, cause, review_status, intervention_status, payment_status, created_at, property_id")
      .order("created_at", { ascending: false })
      .limit(6),
    supabaseAdmin.from("tenant_files").select("tenant_file_id, file_is_complete"),
  ]);

  return (
    <AdminHomePage
      properties={(propertiesRes.data || []) as any[]}
      applications={(applicationsRes.data || []) as any[]}
      interventions={(interventionsRes.data || []) as any[]}
      tenantFilesCount={tenantFilesRes.data?.length || 0}
      completedTenantFilesCount={(tenantFilesRes.data || []).filter((f) => f.file_is_complete).length}
    />
  );
}
