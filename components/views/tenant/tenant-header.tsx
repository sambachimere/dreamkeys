import Link from "next/link";
import Image from "next/image";
import { Bars3Icon, BellIcon } from "@heroicons/react/24/outline";

import { AvatarComp } from "@/components/ui/custom/avatar-comp";

import { LayoutSlideOverTabs, useLayoutSlideOverStore } from "@/stores/layout-slide-over-store";

import Logo from "@/public/logos/logo.png";
import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";
import HelpIcon from "@/public/icons/help.png";
import { cn } from "@/lib/utils";

export function TenantHeader({ userProfile, setSidebarOpen, openNotificationsTab, openHelpTab, openProfileTab }) {
  const { tenantTab } = useLayoutSlideOverStore();

  return (
    <div className="fixed z-50 flex w-full items-center justify-between border-b bg-white px-5">
      <button type="button" className="-m-2.5 flex flex-1 p-2.5 text-gray-700 lg:hidden" onClick={setSidebarOpen}>
        <span className="sr-only">Open sidebar</span>
        <Bars3Icon className="h-6 w-6" aria-hidden="true" />
      </button>
      <Link
        href="#"
        className="hidden rounded-full bg-pinkDK px-4 py-2 font-semibold text-white transition hover:bg-pinkDK hover:text-white lg:block"
      >
        Économisez 400€ sur votre loyer
      </Link>

      <div className="flex flex-1 items-stretch justify-center">
        <div className="flex flex-shrink-0 items-center">
          <Link href="/user/owner" className="flex h-8 shrink-0 items-center">
            <Image src={DreamKeysMapPinLogo} alt="Map Pin Logo DreamKeys" className="w-12 sm:w-16" />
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
          <BellIcon className="h–[30px] w-[30px] sm:h-[35px] sm:w-[35px]" aria-hidden="true" />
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
