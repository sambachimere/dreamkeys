import { createClient as createClientInstance } from "@/lib/supabase/client";
import { ApplicationsService } from "@/services/supabase/applications/applications-service";

class ApplicationsServiceClient extends ApplicationsService {
  constructor() {
    super(createClientInstance, true);
  }
}

export const applicationsServiceClient = new ApplicationsServiceClient();
