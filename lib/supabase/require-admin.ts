import "server-only";

import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";
import { usersAdminServiceAdmin } from "@/services/supabase/users-admin/users-admin-service-server";

export type AdminAuthResult = {
  authorized: boolean;
  user?: User;
  response?: NextResponse;
};

export async function requireAdmin(): Promise<AdminAuthResult> {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      authorized: false,
      response: new NextResponse("Unauthorized", { status: 401 }),
    };
  }

  const isAdmin = await usersAdminServiceAdmin.getIsUserAdmin({
    profileId: user.id,
  });

  if (!isAdmin) {
    return {
      authorized: false,
      response: new NextResponse("Forbidden", { status: 403 }),
    };
  }

  return { authorized: true, user };
}
