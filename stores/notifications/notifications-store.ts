import { Profiles } from "@/services/client/profile-service";
import { Notifications } from "@/services/supabase/notifications/notifications-service";
import { notificationsServiceClient } from "@/services/supabase/notifications/notifications-service-client";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

type NotificationsState = {
  // state
  currentNotifications: Notifications["Row"][];

  // computed
  seenNotifications: Notifications["Row"][];
  notSeenNotifications: Notifications["Row"][];
};
type NotificationsActions = {
  // actions
  setCurrentNotifications: (notifications: Notifications["Row"][]) => void;
  setSeenNotifications: (notifications: Notifications["Row"][]) => void;
  setNotSeenNotifications: (notifications: Notifications["Row"][]) => void;

  // effects
  fetchCurrentNotifications: (params: { userId: Profiles["Row"]["profile_id"] }) => void;

  // computed effects
  computedSeenAndNotSeenNotifications: () => void;
};
type NotificationsActionsStore = NotificationsState & NotificationsActions;

const NOTIFICATIONS_STORE_DEFAULT_VALUES: NotificationsState = {
  // state
  currentNotifications: [],

  seenNotifications: [],
  notSeenNotifications: [],
};
export const useNotificationsStore = create<NotificationsActionsStore>()(
  devtools(
    (set, get) => ({
      // state
      ...NOTIFICATIONS_STORE_DEFAULT_VALUES,

      // actions
      setCurrentNotifications: (notifications: Notifications["Row"][]) => {
        set({ currentNotifications: notifications });
      },

      setSeenNotifications: (notifications: Notifications["Row"][]) => {
        set({ seenNotifications: notifications });
      },
      setNotSeenNotifications: (notifications: Notifications["Row"][]) => {
        set({ notSeenNotifications: notifications });
      },

      // effects
      fetchCurrentNotifications: async (params: { userId: Profiles["Row"]["profile_id"] }) => {
        const notifications = await notificationsServiceClient
          .getNotificationsByUserId({
            userId: params.userId,
          })
          .catch(() => {
            console.error("Failed to fetch notifications");
            throw new Error("Failed to fetch notifications");
          });

        set({ currentNotifications: notifications });
      },

      // computed effects
      computedSeenAndNotSeenNotifications: () => {
        const { currentNotifications } = get();

        if (!currentNotifications?.length) {
          set({ seenNotifications: [], notSeenNotifications: [] });
          return;
        }

        const { seenNotifications, notSeenNotifications } = currentNotifications.reduce(
          (cumul, current) => {
            if (current.has_seen) {
              cumul.seenNotifications.push(current);
            } else {
              cumul.notSeenNotifications.push(current);
            }

            return cumul;
          },
          { seenNotifications: [], notSeenNotifications: [] },
        );

        set({ seenNotifications, notSeenNotifications });
      },
    }),
    {
      name: "NotificationsStore",
      store: "NotificationsStore",
    },
  ),
);
