import { createSupabaseAdminInstance } from "@/lib/supabase/admin";
import { createClient as createServerInstance } from "@/lib/supabase/server";
import { UsersAdminService } from "@/services/supabase/users-admin/users-admin-service";

class UsersAdminServiceServer extends UsersAdminService {
  constructor() {
    super(null, false);
  }

  protected _refreshSupabaseInstance() {
    this.supabaseBuilder = () => createServerInstance();
    this.supabase = createServerInstance();
  }
}

class UsersAdminServiceAdmin extends UsersAdminService {
  constructor() {
    super(createSupabaseAdminInstance, false);
  }
}

export const usersAdminServiceServer = new UsersAdminServiceServer();
export const usersAdminServiceAdmin = new UsersAdminServiceAdmin();
