import { createClient as createClientInstance } from "@/lib/supabase/client";
import { UsersAdminService } from "@/services/supabase/users-admin/users-admin-service";

class UsersAdminServiceClient extends UsersAdminService {
  constructor() {
    super(createClientInstance, true);
  }
}

export const usersAdminServiceClient = new UsersAdminServiceClient();
