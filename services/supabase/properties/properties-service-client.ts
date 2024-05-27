import { createClient as createClientInstance } from "@/lib/supabase/client";
import { PropertiesService } from "@/services/supabase/properties/properties-service";

class PropertiesServiceClient extends PropertiesService {
  constructor() {
    super(createClientInstance, true);
  }
}

export const propertiesServiceClient = new PropertiesServiceClient();
