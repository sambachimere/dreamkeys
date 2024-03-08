import Link from 'next/link';
import Image from 'next/image';
import { Bars3Icon, BellIcon } from '@heroicons/react/24/outline';

import { AvatarComp } from '@/components/ui/custom/avatar-comp';

import {
  LayoutSlideOverTabs,
  useLayoutSlideOverStore,
} from '@/stores/layout-slide-over-store';

import Logo from '@/public/logos/logo.png';
import DreamKeysMapPinLogo from '@/public/logos/dreamkeys-map-pin.svg';
import HelpIcon from '@/public/icons/help.png';
import { cn } from '@/lib/utils';

export function TenantHeader({
  userProfile,
  setSidebarOpen,
  openNotificationsTab,
  openHelpTab,
  openProfileTab,
}) {
  const { tenantTab } = useLayoutSlideOverStore();

  return (
    <div className="fixed z-50 flex w-full items-center justify-between border-b bg-white px-5">
      <button
        type="button"
        className="-m-2.5 p-2.5 text-gray-700 lg:hidden"
        onClick={setSidebarOpen}
      >
        <span className="sr-only">Open sidebar</span>
        <Bars3Icon className="h-6 w-6" aria-hidden="true" />
      </button>
      <Link
        href=""
        className="bg-pinkDK hover:bg-pinkDK hidden rounded-full px-4 py-2 font-semibold text-white transition hover:text-white lg:block"
      >
        Économisez 400€ sur votre loyer
      </Link>

      {/* <Link href="/" className="flex h-16 shrink-0 items-center">
        <Image src={Logo} alt="Logo DreamKeys" className="w-44 lg:w-52" />
      </Link> */}
      <div className="flex flex-1 items-stretch justify-center">
        <div className="flex flex-shrink-0 items-center">
          <Link href="/user/owner" className="flex h-8 shrink-0 items-center">
            <Image
              src={DreamKeysMapPinLogo}
              alt="Map Pin Logo DreamKeys"
              className="w-12 sm:w-16"
            />
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div
          className={cn(
            'hover:border-blackDK h-[63px] cursor-pointer border-b-4 border-transparent pt-4 text-black',
            tenantTab === LayoutSlideOverTabs.NOTIFICATIONS && 'border-blackDK',
          )}
          onClick={openNotificationsTab}
        >
          <span className="sr-only">Voir les notifications</span>
          <BellIcon
            className="h-[35px] w-[35px] sm:h-8 sm:w-8 lg:h-9 lg:w-9"
            aria-hidden="true"
          />
        </div>
        <div
          className={cn(
            'hover:border-blackDK h-[65px] cursor-pointer border-b-4 border-transparent pt-[18px] text-black',
            tenantTab === LayoutSlideOverTabs.HELP && 'border-blackDK',
          )}
          onClick={openHelpTab}
        >
          <span className="sr-only">Voir le centre d'aide</span>
          <Image
            src={HelpIcon}
            alt="Help Icon"
            className="w-[30px] cursor-pointer sm:w-7 lg:w-8"
            aria-hidden="true"
          />
        </div>
        <div
          className={cn(
            'hover:border-blackDK ml-1 h-[63px] cursor-pointer border-b-4 border-transparent pt-[16px] text-black lg:h-[67px]',
            tenantTab === LayoutSlideOverTabs.PROFILE && 'border-blackDK',
          )}
          onClick={openProfileTab}
        >
          <span className="sr-only">Voir le profile</span>
          <AvatarComp
            classnames="h-8 w-8 lg:h-[37px] lg:w-[37px] text-xs text-white"
            avatarFallbackClassnames="bg-pinkDK"
            initials={`${userProfile?.first_name.charAt(0)}${userProfile?.last_name.charAt(0)}`}
          />
          {/* <div
            className="flex cursor-pointer items-center justify-between gap-2 rounded-full border border-darkBlueDK bg-white"
            aria-hidden="true"
          >
            <AvatarComp
              classnames="h-5 w-5 border border-darkBlueDK sm:h-6 sm:w-6 lg:h-[29px] lg:w-[29px] text-xs text-white"
              avatarFallbackClassnames="bg-pinkDK"
              initials={`${userProfile?.first_name.charAt(0)}${userProfile?.last_name.charAt(0)}`}
            />
          </div> */}
        </div>
      </div>
    </div>
  );
}
