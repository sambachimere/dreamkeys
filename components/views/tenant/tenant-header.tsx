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

  return (
    <div className="tenant-header fixed z-50 flex w-full items-center justify-between border-b bg-white px-5">
      <button type="button" className="-m-2.5 flex flex-1 p-2.5 text-gray-700 lg:hidden" onClick={setSidebarOpen}>
        <span className="sr-only">Open sidebar</span>
        <Bars3Icon className="h-6 w-6" aria-hidden="true" />
      </button>

      <div className="hidden items-center gap-2 lg:flex lg:flex-1">
        <Link
          href="/user/tenant/partners"
          className="rounded-full bg-pinkDK px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-pinkDK/90"
        >
          Économisez 400&nbsp;€ sur votre loyer
        </Link>

        {isAdmin && (
          <Link
            href="/admin"
            className="rounded-full border border-pinkDK bg-white px-4 py-2 text-sm font-semibold text-pinkDK transition-colors hover:bg-pinkDK hover:text-white"
          >
            Mon dashboard admin
          </Link>
        )}
      </div>

      <div className="flex flex-1 items-stretch justify-center">
        <div className="flex flex-shrink-0 items-center">
          <Link href="/user/tenant" className="flex h-8 shrink-0 items-center" aria-label="Accueil espace locataire">
            <Image src={DreamKeysMapPinLogo} alt="Logo DreamKeys" className="w-12 sm:w-16" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
        <div
          className={cn(
            "cursor-pointer border-b-4 border-transparent py-2 text-black hover:border-blackDK sm:py-4",
            tenantTab === LayoutSlideOverTabs.NOTIFICATIONS && "border-blackDK",
          )}
          onClick={openNotificationsTab}
        >
          <span className="sr-only">Voir les notifications</span>
          <div className="relative h-fit w-fit">
            <BellIcon className="h–[30px] w-[30px] sm:h-[35px] sm:w-[35px]" aria-hidden="true" />
            {notSeenNotifications.length > 0 && (
              <div className="absolute -left-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-pinkDK text-xs text-white">
                {notSeenNotifications.length}
              </div>
            )}
          </div>
        </div>
        <div
          className={cn(
            "cursor-pointer border-b-4 border-transparent py-2 text-black hover:border-blackDK sm:py-4",
            tenantTab === LayoutSlideOverTabs.HELP && "border-blackDK",
          )}
          onClick={openHelpTab}
        >
          <span className="sr-only">Voir le centre d'aide</span>
          <Image
            src={HelpIcon}
            alt="Help Icon"
            className="h–[30px] w-[30px] cursor-pointer p-[2px] sm:h-[35px] sm:w-[35px]"
            aria-hidden="true"
          />
        </div>
        <div
          className={cn(
            "cursor-pointer border-b-4 border-transparent py-2 text-black hover:border-blackDK sm:py-4",
            tenantTab === LayoutSlideOverTabs.PROFILE && "border-blackDK",
          )}
          onClick={openProfileTab}
        >
          <span className="sr-only">Voir le profile</span>
          <AvatarComp
            classnames="text-xs text-white h-[35px] w-[35px] p-[2px] sm:p-[0.5px]"
            avatarFallbackClassnames="bg-pinkDK"
            initials={
              userProfile?.first_name && userProfile?.last_name
                ? `${userProfile?.first_name.charAt(0)}${userProfile?.last_name.charAt(0)}`
                : "U"
            }
          />
        </div>
      </div>
    </div>
  );
}
