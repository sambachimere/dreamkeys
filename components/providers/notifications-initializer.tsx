"use client";

import { notificationsServiceClient } from "@/services/supabase/notifications/notifications-service-client";
import { useNotificationsStore } from "@/stores/notifications/notifications-store";
import { RealtimeChannel, User } from "@supabase/supabase-js";
import { useEffect } from "react";

export type NotificationsInitializerProps = {
  user: User;
};
/**
 * NotificationsInitializer
 * Used to initialize the notifications store and the notifications channels
 */
export function NotificationsInitializer({ user }: NotificationsInitializerProps) {
  const { currentNotifications, fetchCurrentNotifications, computedSeenAndNotSeenNotifications } =
    useNotificationsStore();

  useEffect(() => {
    computedSeenAndNotSeenNotifications();
  }, [currentNotifications]);

  useEffect(() => {
    if (!user) return;

    _fetchCurrentNotifications();
    const channel$ = _initNotificationsChannel();

    return () => {
      channel$.unsubscribe();
    };
  }, [user]);

  function _fetchCurrentNotifications() {
    fetchCurrentNotifications({ userId: user.id });
  }

  function _initNotificationsChannel(): RealtimeChannel {
    return notificationsServiceClient.getNotificationsChannelByUserId({ userId: user.id }, () => {
      console.log("Notifications updated!");
      fetchCurrentNotifications({ userId: user.id });
    });
  }

  return null;
}
