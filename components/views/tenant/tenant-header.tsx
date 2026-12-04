import Link from "next/link";
import Image from "next/image";
import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";
import HelpIcon from "@/public/icons/help.png";
import { Bars3Icon, BellIcon } from "@heroicons/react/24/outline";
import { AvatarComp } from "@/components/ui/custom/avatar-comp";
import { LayoutSlideOverTabs, useLayoutSlideOverStore } from "@/stores/layout-slide-over-store";
import { cn } from "@/lib/utils";
import { Profiles } from "@/services/client/profile-service";
import { useNotificationsStore } from "@/stores/notifications/notifications-store";

export type TenantHeaderProps = {
  userProfile: Profiles["Row"];
  setSidebarOpen: () => void;
  openNotificationsTab: () => void;
  openHelpTab: () => void;
  openProfileTab: () => void;
  isAdmin: boolean;
};

export function TenantHeader({
  userProfile,
  setSidebarOpen,
  openNotificationsTab,
  openHelpTab,
  openProfileTab,
  isAdmin = false,
}: TenantHeaderProps) {
  const { tenantTab } = useLayoutSlideOverStore();
  const { notSeenNotifications } = useNotificationsStore();

  const initials =
    userProfile?.first_name?.charAt(0) && userProfile?.last_name?.charAt(0)
      ? `${userProfile.first_name.charAt(0)}${userProfile.last_name.charAt(0)}`
      : "DK";

  return (
    <header className="tenant-header fixed z-50 flex h-[64px] w-full items-center justify-between border-b border-stone-200/80 bg-white/95 px-5 backdrop-blur-md sm:h-[72px]">
      <button
        type="button"
        aria-label="Ouvrir la navigation"
        className="-m-2.5 flex flex-1 p-2.5 text-darkBlueDK lg:hidden"
        onClick={setSidebarOpen}
      >
        <Bars3Icon className="h-6 w-6" aria-hidden="true" />
      </button>

      <div className="hidden items-center gap-2 lg:flex lg:flex-1">
        <Link
          href="/user/tenant/partners"
          className="rounded-full bg-darkBlueDK px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
        >
          Économisez 400&nbsp;€ sur votre loyer
        </Link>

        {isAdmin ? (
          <Link
            href="/admin/dashboard"
            className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-darkBlueDK transition-colors hover:border-darkBlueDK hover:bg-[#F7F5F2]"
          >
            Back-office agence
          </Link>
        ) : null}
      </div>

      <div className="flex flex-1 items-stretch justify-center">
        <div className="flex shrink-0 items-center">
          <Link href="/user/tenant" className="flex h-8 shrink-0 items-center" aria-label="Accueil espace locataire">
            <Image src={DreamKeysMapPinLogo} alt="Logo DreamKeys" className="w-10 sm:w-12" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="Voir les notifications"
          className={cn(
            "relative flex h-10 w-10 items-center justify-center rounded-full text-darkBlueDK transition-colors hover:bg-[#F7F5F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
            tenantTab === LayoutSlideOverTabs.NOTIFICATIONS && "bg-[#F7F5F2]",
          )}
          onClick={openNotificationsTab}
        >
          <BellIcon className="h-6 w-6" aria-hidden="true" />
          {notSeenNotifications.length > 0 ? (
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-pinkDK text-[10px] font-bold text-white">
              {notSeenNotifications.length}
            </span>
          ) : null}
        </button>

        <button
          type="button"
          aria-label="Voir le centre d'aide"
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#F7F5F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
            tenantTab === LayoutSlideOverTabs.HELP && "bg-[#F7F5F2]",
          )}
          onClick={openHelpTab}
        >
          <Image src={HelpIcon} alt="" aria-hidden="true" className="h-6 w-6 object-contain" />
        </button>

        <button
          type="button"
          aria-label="Voir le profil"
          className={cn(
            "rounded-full p-0.5 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
            tenantTab === LayoutSlideOverTabs.PROFILE && "ring-2 ring-darkBlueDK",
          )}
          onClick={openProfileTab}
        >
          <AvatarComp
            classnames="text-xs text-white h-9 w-9 font-semibold"
            avatarFallbackClassnames="bg-darkBlueDK text-white"
            initials={initials}
          />
        </button>
      </div>
    </header>
  );
}
