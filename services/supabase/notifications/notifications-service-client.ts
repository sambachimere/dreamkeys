import { createClient as createClientInstance } from "@/lib/supabase/client";
import { NotificationsService } from "@/services/supabase/notifications/notifications-service";

class NotificationsServiceClient extends NotificationsService {
  constructor() {
    console.log("YO", Math.random());
    super(createClientInstance, true);
  }
}

export const notificationsServiceClient = new NotificationsServiceClient();
