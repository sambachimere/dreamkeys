import { createSupabaseAdminInstance } from "@/lib/supabase/admin";
import { createClient as createServerInstance } from "@/lib/supabase/server";
import { PropertiesService } from "@/services/supabase/properties/properties-service";

class PropertiesServiceServer extends PropertiesService {
  constructor() {
    super(null, false);
  }

  protected _refreshSupabaseInstance() {
    this.supabaseBuilder = () => createServerInstance();
    this.supabase = createServerInstance();
  }
}

class PropertiesServiceAdmin extends PropertiesService {
  constructor() {
    super(createSupabaseAdminInstance, false);
  }
}

export const propertiesServiceServer = new PropertiesServiceServer();
export const propertiesServiceAdmin = new PropertiesServiceAdmin();
