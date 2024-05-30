import { Profiles } from "@/services/client/profile-service";
import { SupabaseService } from "@/services/supabase/_generic/supabase-service";
import { Database } from "@/types/database/schema";

export type Notifications = Database["public"]["Tables"]["notifications"];
export type NotificationsWithAllRelations = Notifications["Row"] & {
  profiles: Profiles["Row"];
  //  * Add relations types as they are implemented
};

const SELECT_ALL_NOTIFICATIONS_WITH_ALL_RELATIONS = `
  *
  , profiles(*)
`;

export abstract class NotificationsService extends SupabaseService {
  getNotificationsChannelByUserId(
    params: { userId: Profiles["Row"]["profile_id"] },
    onNotificationsChanges: (updatedRecors: any) => void,
  ) {
    this._refreshSupabaseInstance();

    const _channelName = `notifications:profile_id=eq.${params.userId}`;
    const channel = this.supabase //
      .channel(_channelName)
      .on(
        "postgres_changes",
        {
          event: "*", //
          schema: "public",
          table: "notifications",
          filter: `profile_id=eq.${params.userId}`,
        },
        onNotificationsChanges,
      )
      .subscribe();

    return channel;
  }

  async getNotificationsByUserId(params: { userId: Profiles["Row"]["profile_id"] }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("notifications")
      .select(SELECT_ALL_NOTIFICATIONS_WITH_ALL_RELATIONS)
      .eq("profile_id", params.userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[Notification Service] Error fetching user's notifications", error);
      throw error;
    }

    return data as NotificationsWithAllRelations[];
  }

  async createNotification(params: { userId: Profiles["Row"]["profile_id"]; notification: Notifications["Row"] }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("notifications")
      .insert([
        {
          ...params.notification,
          profile_id: params.userId,
        },
      ])
      .select();

    if (error) {
      console.error("[Notification Service] Error creating notification", error);
      throw error;
    }

    return data as Notifications["Row"][];
  }

  async updateNotification(params: {
    notificationId: Notifications["Row"]["id"];
    notification: Notifications["Update"];
  }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("notifications")
      .update(params.notification)
      .eq("id", params.notificationId)
      .select();

    if (error) {
      console.error("[Notification Service] Error updating notification", error);
      throw error;
    }

    return data as Notifications["Row"][];
  }

  async upsertNotifications(params: { notifications: Notifications["Update"][] }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("notifications")
      .upsert(params.notifications)
      .select();

    if (error) {
      console.error("[Notification Service] Error upserting notifications", error);
      throw error;
    }

    return data as Notifications["Row"][];
  }

  async deleteNotification(params: { notificationId: Notifications["Row"]["id"] }) {
    this._refreshSupabaseInstance();

    const { error } = await this.supabase //
      .from("notifications")
      .delete()
      .eq("id", params.notificationId);

    if (error) {
      console.error("[Notification Service] Error deleting notification", error);
      throw error;
    }
  }
}
