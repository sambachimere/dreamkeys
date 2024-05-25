import { createSupabaseAdminInstance } from "@/lib/supabase/admin";
import { createClient as createServerInstance } from "@/lib/supabase/server";
import { MandatesService } from "@/services/supabase/mandates/mandates-service";

class MandatesServiceServer extends MandatesService {
  constructor() {
    super(null, false);
  }

  protected _refreshSupabaseInstance() {
    this.supabaseBuilder = () => createServerInstance();
    this.supabase = createServerInstance();
  }
}

class MandatesServiceAdmin extends MandatesService {
  constructor() {
    super(createSupabaseAdminInstance, false);
  }
}

export const manadatesServiceServer = new MandatesServiceServer();
export const manadatesServiceAdmin = new MandatesServiceAdmin();
