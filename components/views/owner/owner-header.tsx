"use client";

import Link from "next/link";
import { Bell, HelpCircle, Menu, Plus, ShieldCheck } from "lucide-react";

import { AvatarComp } from "@/components/ui/custom/avatar-comp";
import { LayoutSlideOverTabs, useLayoutSlideOverStore } from "@/stores/layout-slide-over-store";
import { cn } from "@/lib/utils";
import { Profiles } from "@/services/client/profile-service";
import { useNotificationsStore } from "@/stores/notifications/notifications-store";

export type OwnerHeaderProps = {
  userProfile: Profiles["Row"];
  setSidebarOpen: () => void;
  openNotificationsTab: () => void;
  openHelpTab: () => void;
  openProfileTab: () => void;
  isAdmin: boolean;
};

export function OwnerHeader({
  userProfile,
  setSidebarOpen,
  openNotificationsTab,
  openHelpTab,
  openProfileTab,
  isAdmin = false,
}: OwnerHeaderProps) {
  const { tab } = useLayoutSlideOverStore();
  const { notSeenNotifications } = useNotificationsStore();

  const fullName = [userProfile?.first_name, userProfile?.last_name].filter(Boolean).join(" ").trim();
  const initials =
    userProfile?.first_name?.charAt(0) && userProfile?.last_name?.charAt(0)
      ? `${userProfile.first_name.charAt(0)}${userProfile.last_name.charAt(0)}`
      : "DK";

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Ouvrir la navigation"
          className="-ml-1.5 rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-darkBlueDK lg:hidden"
          onClick={setSidebarOpen}
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <Link
          href="/user/owner/properties/create/your-property/step-1"
          className="hidden items-center gap-1.5 rounded-lg bg-darkBlueDK px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-darkBlueDK/90 sm:inline-flex"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ajouter un logement</span>
        </Link>

        {isAdmin ? (
          <Link
            href="/admin/dashboard"
            className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-darkBlueDK transition-colors hover:bg-slate-50 sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>Back-office agence</span>
          </Link>
        ) : null}
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          aria-label="Voir les notifications"
          className={cn(
            "relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-darkBlueDK focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
            tab === LayoutSlideOverTabs.NOTIFICATIONS && "bg-slate-100 text-darkBlueDK",
          )}
          onClick={openNotificationsTab}
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
          {notSeenNotifications.length > 0 ? (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-pinkDK px-1 text-[10px] font-semibold text-white tabular-nums">
              {notSeenNotifications.length}
            </span>
          ) : null}
        </button>

        <button
          type="button"
          aria-label="Voir le centre d'aide"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-darkBlueDK focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
            tab === LayoutSlideOverTabs.HELP && "bg-slate-100 text-darkBlueDK",
          )}
          onClick={openHelpTab}
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mx-1 hidden h-5 w-px bg-slate-200 sm:block" aria-hidden="true" />

        <button
          type="button"
          aria-label="Voir le profil"
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-2 py-1 text-left transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
            tab === LayoutSlideOverTabs.PROFILE && "bg-slate-100",
          )}
          onClick={openProfileTab}
        >
          <AvatarComp
            classnames="text-xs text-white h-7 w-7 font-semibold"
            avatarFallbackClassnames="bg-darkBlueDK text-white"
            initials={initials}
          />
          {fullName ? <span className="hidden text-xs font-medium text-darkBlueDK sm:inline">{fullName}</span> : null}
        </button>
      </div>
    </header>
  );
}
