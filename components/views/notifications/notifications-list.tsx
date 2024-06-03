"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useLayoutSlideOverStore } from "@/stores/layout-slide-over-store";
import { useNotificationsStore } from "@/stores/notifications/notifications-store";
import { Dialog } from "@headlessui/react";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { CheckCircleIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import { User } from "@supabase/supabase-js";
import { notificationsServiceClient } from "@/services/supabase/notifications/notifications-service-client";
import { Notifications } from "@/services/supabase/notifications/notifications-service";

const DEBOUNCE_TIME = 1500;
let debounceTimeout: NodeJS.Timeout = null;
let hasSeen = false;

export type NotificationsListProps = {
  user: User;
};
export function NotificationsList({ user }: NotificationsListProps) {
  const { closeSlideOver, closeTenantSlideOver } = useLayoutSlideOverStore();
  const { notSeenNotifications, seenNotifications, fetchCurrentNotifications } = useNotificationsStore();

  const [toggleOldNotifications, setToggleOldNotifications] = useState(false);

  useEffect(() => {
    if (!user) return;

    fetchCurrentNotifications({ userId: user.id });
  }, [user]);

  useEffect(() => {
    if (debounceTimeout) clearTimeout(debounceTimeout);

    debounceTimeout = setTimeout(() => {
      console.log("times up");
      hasSeen = true;
    }, DEBOUNCE_TIME);

    return () => {
      console.log("on unmount", hasSeen);

      if (hasSeen) {
        console.log("hasSeen", hasSeen);
        hasSeen = false;
        updateNotSeenNotifications(notSeenNotifications);
      }
    };
  }, [notSeenNotifications]);

  function updateNotSeenNotifications(notificationToUpdate: Notifications["Row"][] = []) {
    const updatedNotifications: Notifications["Update"][] = notificationToUpdate.map((notification) => ({
      id: notification.id,
      has_seen: true,
    }));

    console.log("updateNotSeenNotifications()", updatedNotifications);

    if (updatedNotifications.length === 0) return;

    notificationsServiceClient.upsertNotifications({ notifications: updatedNotifications });
  }

  function handleOnHeaderClick() {
    closeSlideOver();
    closeTenantSlideOver();
  }

  return (
    <div className="notifications-list relative mt-[56px] flex h-[calc(100vh-68px)] max-h-[calc(100vh-68px)] flex-col overflow-y-scroll bg-white shadow-xl sm:mt-[72px]">
      <header className="flex cursor-pointer items-center justify-between border-b p-4" onClick={handleOnHeaderClick}>
        <ArrowLeftIcon className="w-8 text-blackDK" />
        <p className="flex w-full justify-center text-lg font-semibold leading-6 text-blackDK lg:text-xl">
          Mes notifications
        </p>
      </header>

      <div className="relative flex h-full flex-col">
        {notSeenNotifications.length === 0 && (
          <div className="flex flex-col items-center justify-center border-b px-4 py-8 text-center text-blackDK sm:px-6">
            <CheckCircleIcon className="w-14 text-[#21B86E]" />
            <h2 className="text-xl font-semibold lg:text-2xl">Vous êtes à jour !</h2>
            <p className="">Aucune notification en attente</p>
          </div>
        )}

        <div className="not-seen-notification-list">
          {notSeenNotifications.map((notSeenNotification) => (
            <div key={notSeenNotification.id}>
              <NotificationRow notification={notSeenNotification} />
            </div>
          ))}
        </div>

        <div
          className="flex cursor-pointer items-center gap-4 border-b px-4 py-4 text-sm text-blackDK sm:px-6 lg:text-base"
          onClick={() => setToggleOldNotifications((curr) => !curr)}
        >
          <ChevronDownIcon className={cn("w-6 lg:w-7", toggleOldNotifications ? "rotate-180" : "rotate-0")} />
          <p>Notifications précédentes</p>
        </div>

        <div
          className={cn("seen-notification-list", toggleOldNotifications ? "overflow-visible" : "h-0 overflow-hidden")}
        >
          {seenNotifications.map((seenNotification) => (
            <div key={seenNotification.id}>
              <NotificationRow notification={seenNotification} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export type NotificationRowProps = {
  notification: Notifications["Row"];
};
export function NotificationRow({ notification }: NotificationRowProps) {
  return (
    <Link href={notification.redirection_url || ""}>
      <div className="flex flex-col justify-center space-y-2 border-b px-4 py-4 text-blackDK sm:px-6">
        <h2 className="text-md font-semibold lg:text-lg">{notification.title}</h2>
        <div className="text-sm lg:text-base" dangerouslySetInnerHTML={{ __html: notification.content }}></div>
        <p className="text-sm text-grayDK lg:text-base">{}</p>
      </div>
    </Link>
  );
}
