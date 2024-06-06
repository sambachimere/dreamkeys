import { createAdminInstance } from "@/lib/supabase/admin";
import { createClient as createServerInstance } from "@/lib/supabase/server";
import { ApplicationsService } from "@/services/supabase/applications/applications-service";

class ApplicationsServiceServer extends ApplicationsService {
  constructor() {
    super(null, false);
  }

  protected _refreshSupabaseInstance() {
    this.supabaseBuilder = () => createServerInstance();
    this.supabase = createServerInstance();
  }
}

class ApplicationsServiceAdmin extends ApplicationsService {
  constructor() {
    super(createAdminInstance, false);
  }
}

export const applicationsServiceServer = new ApplicationsServiceServer();
export const applicationsServiceAdmin = new ApplicationsServiceAdmin();
