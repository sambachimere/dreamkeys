import { createClient as createServerInstance } from "@/lib/supabase/server";
import { createAdminServerInstance } from "@/lib/supabase/admin-server";
import { NotificationsService } from "@/services/supabase/notifications/notifications-service";

class NotificationsServiceServer extends NotificationsService {
  constructor() {
    super(createServerInstance, false);
  }
}

class NotificationsServiceAdminServer extends NotificationsService {
  constructor() {
    super(createAdminServerInstance, false);
  }
}

export const notificationsServiceServer = new NotificationsServiceServer();
export const notificationsServiceAdminServer = new NotificationsServiceAdminServer();
