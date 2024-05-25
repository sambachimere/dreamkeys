import { createClient as createClientInstance } from "@/lib/supabase/client";
import { MandatesService } from "@/services/supabase/mandates/mandates-service";

class MandatesServiceClient extends MandatesService {
  constructor() {
    super(createClientInstance, true);
  }
}

export const mandatesServiceClient = new MandatesServiceClient();
