'use client';

import { Fragment, useEffect, useState } from 'react';
import { Dialog, Menu, Transition } from '@headlessui/react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Bars3Icon,
  AdjustmentsHorizontalIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import {
  HomeIcon,
  KeyIcon,
  UserIcon,
  CircleStackIcon,
  WrenchScrewdriverIcon,
  ChevronRightIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/solid';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

import { OwnerHeader } from '@/components/views/owner/owner-header';
import { Button } from '@/components/ui/button';
import {
  Dialog as ShadcnDialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Logement,
  Notification,
  Incident,
  Fiscalite,
  Virement,
  Prelevement,
  Parrainage,
  Partenaires,
  Support,
  Ressources,
  EstimateurDeLoyer,
  RegulariserLesCharges,
  RendementLocatif,
  RIBEtOffre,
  NotificationsSettings,
  Compte,
} from '@/components/ui/custom/liens-rapides';
import { SellPropertyModal } from '@/components/ui/custom/modals/sell-property-modal';

import { useProfilesStore } from '@/stores/ProfilesStore';
import {
  LayoutSlideOverTabs,
  LayoutSlideOverSections,
  useLayoutSlideOverStore,
} from '@/stores/layout-slide-over-store';
import { updateUserProfileByUserId } from '@/services/client/profile-service';
import { createClient } from '@/lib/supabase/client';

import { Database } from '@/types/database/schema';
import { UserTypes } from '@/types/database/UserTypes';

import Logo from '@/public/logos/logo.png';
import GiftIcon from '@/public/icons/gift.webp';
import { OwnerSlideOver } from '@/components/views/owner/owner-slide-over';
import { AvatarComp } from '@/components/ui/custom/avatar-comp';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function OwnerDashboardLayout({
  session,
  children,
  profile,
  userPublishedPropertiesIds,
  userRentedPropertiesIds,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();
  const [fetchUserProfile] = useProfilesStore((state) => [
    state.fetchUserProfile,
  ]);

  const [userProfile, setUserProfile] = useState(profile);
  const [firstVisitDialog, setFirstVisitDialog] = useState(false);
  const { toggleTab } = useLayoutSlideOverStore();

  // console.log("OwnerDashboardLayout -> pathname: ", pathname);

  const navigation = [
    {
      name: 'Inscription',
      href: userProfile.last_onboarding_page,
      icon: AdjustmentsHorizontalIcon,
      current: true,
    },
    { name: 'Accueil', href: '/user/owner', icon: HomeIcon, current: true },
    {
      name: 'Mes logements',
      href: '/user/owner/properties',
      icon: KeyIcon,
      current: false,
    },
    {
      name: 'Recherche locataire',
      href: '/user/owner/tenant-search',
      icon: UserIcon,
      current: false,
    },
    {
      name: 'Mes finances',
      href: '/user/owner/finances',
      icon: CircleStackIcon,
      current: false,
    },
    {
      name: 'Mes incidents',
      href: '/user/owner/interventions',
      icon: WrenchScrewdriverIcon,
      current: false,
    },
  ];

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Modals states
  const [openModal, setOpenModal] = useState(false);
  const [displaySellPropertyModal, setdisplaySellPropertyModal] =
    useState(false);
  const [displayCreatePropertyModal, setdisplayCreatePropertyModal] =
    useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    initialLoad();
  }, [session]);

  async function initialLoad() {
    await fetchUserProfile({ userId: session?.user?.id });
  }

  useEffect(() => {
    const firstVisit = userProfile?.first_visit_second_dashboard;
    const userType = userProfile?.type;
    const firstOwnerDashboardVisit =
      firstVisit &&
      userType === UserTypes.TENANT &&
      pathname.includes('/user/owner');

    if (firstOwnerDashboardVisit) {
      setFirstVisitDialog(true);
      (async () => {
        await updateUserProfileByUserId({
          userId: userProfile?.profile_id,
          updateParams: {
            ...userProfile,
            first_visit_second_dashboard: false,
          },
        });
      })();
    }
  }, [profile]);

  // TODO dismiss legacy code - now should redirect to /onboarding/{user-type}
  useEffect(() => {
    if (userProfile.first_connection) {
      // * /user layout should handle the redirection to the corresponding onboarding page
      router.push('/user');
    } else if (!userProfile.onboarding_completed) {
      router.push(`${userProfile.last_onboarding_page}`);
    } else if (
      userProfile.onboarding_completed &&
      pathname === userProfile.last_onboarding_page
    ) {
      router.push('/user/owner');
    }
  }, [userProfile]);

  async function copyTextToClipboard(text) {
    if ('clipboard' in navigator) {
      return await navigator.clipboard.writeText(text);
    } else {
      return document.execCommand('copy', true, text);
    }
  }

  function handleOnDashboardSwitchClick() {
    router.push('/user/tenant');
  }

  // TODO?
  function handleOnSellingAHomeClick() {
    setOpenModal(true);
    setdisplaySellPropertyModal(true);
    setdisplayCreatePropertyModal(false);
  }

  async function handleSignOut() {
    // console.log("updateLastActiveDashboard --> userProfile: ", userProfile);
    try {
      const _updateProfile = !userProfile.onboarding_completed
        ? {
            ...userProfile,
            last_onboarding_page: pathname,
            last_active_dashboard: 'owner',
          }
        : { ...userProfile, last_active_dashboard: 'owner' };
      await updateUserProfileByUserId({
        userId: userProfile?.profile_id,
        updateParams: {
          ..._updateProfile,
        },
      });

      await supabase.auth.signOut();

      router.push('/');
      // router.refresh();
    } catch (error) {
      alert('Erreur lors de la mise à jour du dashboard actif');
      console.warn(error);
    }
  }

  return (
    <>
      <OwnerHeader
        userProfile={userProfile}
        setSidebarOpen={() => setSidebarOpen(true)}
        openNotificationsTab={() =>
          toggleTab(LayoutSlideOverTabs.NOTIFICATIONS)
        }
        openHelpTab={() => toggleTab(LayoutSlideOverTabs.HELP)}
        openProfileTab={() => toggleTab(LayoutSlideOverTabs.PROFILE)}
      />

      <OwnerSlideOver />

      <div>
        <div>
          <Transition.Root show={sidebarOpen} as={Fragment}>
            <Dialog
              as="div"
              className="relative z-50 lg:hidden"
              onClose={setSidebarOpen}
            >
              <Transition.Child
                as={Fragment}
                enter="transition-opacity ease-linear duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="transition-opacity ease-linear duration-300"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <div className="fixed inset-0 bg-gray-900/80" />
              </Transition.Child>

              <div className="fixed inset-0 flex">
                <Transition.Child
                  as={Fragment}
                  enter="transition ease-in-out duration-300 transform"
                  enterFrom="-translate-x-full"
                  enterTo="translate-x-0"
                  leave="transition ease-in-out duration-300 transform"
                  leaveFrom="translate-x-0"
                  leaveTo="-translate-x-full"
                >
                  <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                    <Transition.Child
                      as={Fragment}
                      enter="ease-in-out duration-300"
                      enterFrom="opacity-0"
                      enterTo="opacity-100"
                      leave="ease-in-out duration-300"
                      leaveFrom="opacity-100"
                      leaveTo="opacity-0"
                    >
                      <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                        <button
                          type="button"
                          className="-m-2.5 p-2.5"
                          onClick={() => setSidebarOpen(false)}
                        >
                          <span className="sr-only">Close sidebar</span>
                          <XMarkIcon
                            className="h-6 w-6 text-white"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </Transition.Child>
                    {/* Sidebar component, swap this element with another sidebar if you like */}
                    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-[#F7F7F7] px-6 pb-4 pt-5">
                      <Link
                        href="/"
                        className="flex h-16 shrink-0 items-center"
                      >
                        <Image
                          src={Logo}
                          alt="Logo DreamKeys"
                          className="w-52"
                        />
                      </Link>
                      <nav className="flex flex-1 flex-col">
                        <ul
                          role="list"
                          className="flex flex-1 flex-col gap-y-7"
                        >
                          <li>
                            <ul role="list" className="-mx-2 space-y-1">
                              {navigation.map((item) =>
                                !userProfile?.onboarding_completed &&
                                item.name === 'Inscription' ? (
                                  <li key={item.name}>
                                    <button
                                      onClick={() => {
                                        router.push(item.href);
                                        setSidebarOpen(false);
                                      }}
                                      className={classNames(
                                        'text-greenDK group flex w-full items-center gap-x-4 rounded-md bg-gray-50 p-4 text-sm font-semibold leading-normal',
                                      )}
                                    >
                                      <item.icon
                                        className={classNames(
                                          'text-greenDK h-6 w-6 shrink-0',
                                        )}
                                        aria-hidden="true"
                                      />
                                      {item.name}
                                    </button>
                                  </li>
                                ) : !userProfile?.onboarding_completed ? (
                                  <li key={item.name}>
                                    <button
                                      className={classNames(
                                        'group flex w-full cursor-not-allowed items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal opacity-40 hover:bg-transparent hover:text-[#646464]',
                                      )}
                                    >
                                      <item.icon
                                        className={classNames(
                                          'h-6 w-6 shrink-0',
                                        )}
                                        aria-hidden="true"
                                      />
                                      {item.name}
                                    </button>
                                  </li>
                                ) : (
                                  <li key={item.name}>
                                    <button
                                      onClick={() => {
                                        router.push(item.href);
                                        setSidebarOpen(false);
                                      }}
                                      className={classNames(
                                        item.href === pathname && 'bg-white',
                                        item.name === 'Inscription' && 'hidden',
                                        'text-blackDK group flex w-full items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-white',
                                      )}
                                    >
                                      <item.icon
                                        className={classNames(
                                          'h-6 w-6 shrink-0',
                                          item.href === pathname &&
                                            'text-blackDK',
                                        )}
                                        aria-hidden="true"
                                      />
                                      {item.name}
                                    </button>
                                  </li>
                                ),
                              )}
                              <li className="border-blackDK border-t-[0.5px]">
                                {' '}
                                {!userProfile?.onboarding_completed ? (
                                  <button className="pacity-50 group flex w-full cursor-not-allowed items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal opacity-40 hover:bg-transparent">
                                    <Bars3Icon
                                      className="h-6 w-6 shrink-0 "
                                      aria-hidden="true"
                                    />
                                    Menu
                                  </button>
                                ) : (
                                  <div
                                    onClick={() => {
                                      setMenuOpen(!menuOpen);
                                      setSidebarOpen(false);
                                    }}
                                    className="flex cursor-pointer items-center justify-between p-4 hover:bg-white"
                                  >
                                    <div
                                      className={classNames(
                                        'text-blackDK group flex w-full items-center gap-x-4 rounded-md text-sm font-semibold leading-normal',
                                      )}
                                    >
                                      <Bars3Icon
                                        className="text-blackDK group-hover:text-blackDK h-6 w-6 shrink-0"
                                        aria-hidden="true"
                                      />
                                      Menu
                                    </div>
                                    <ChevronRightIcon
                                      className="h-4 w-4 shrink-0 text-[#C2C2C2] group-hover:text-[#C2C2C2]"
                                      aria-hidden="true"
                                    />
                                  </div>
                                )}
                              </li>
                              {/* TODO: delete if we don't want the owner to also have access to a dashboard admin */}
                              {/* <li className="p-2">
                                <button
                                  onClick={handleOnDashboardSwitchClick}
                                  className="border border-greenDK px-5 py-2 text-center text-sm font-semibold leading-normal text-greenDK transition hover:text-greenDK"
                                >
                                  Mon dashboard locataire
                                </button>
                              </li> */}
                            </ul>
                          </li>

                          <li className="border-blackDK mt-auto border-t-[0.5px] pt-4">
                            {!userProfile?.onboarding_completed ? (
                              <button
                                className={classNames(
                                  'group -mx-2 flex cursor-not-allowed items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal opacity-40',
                                )}
                              >
                                <Cog6ToothIcon
                                  className="text-blackDK h-6 w-6 shrink-0"
                                  aria-hidden="true"
                                />
                                Mes préférences
                              </button>
                            ) : (
                              <div
                                onClick={() => {
                                  router.push('/user/owner/edit/notifications');
                                  setSidebarOpen(false);
                                }}
                                className={classNames(
                                  pathname === '/user/owner/edit/notifications'
                                    ? 'bg-white'
                                    : 'hover:bg-white',
                                  'text-blackDK group flex w-full items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal',
                                )}
                              >
                                <Cog6ToothIcon
                                  className="text-blackDK h-6 w-6 shrink-0"
                                  aria-hidden="true"
                                />
                                Mes préférences
                              </div>
                            )}

                            {/* TODO: delete after new logout button has been implement in the v2 sidebar */}
                            {/* <button
                              onClick={handleSignOut}
                              className="group -mx-2 flex gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK"
                            >
                              Se déconnecter
                            </button> */}
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </Dialog.Panel>
                </Transition.Child>
              </div>
            </Dialog>
          </Transition.Root>

          {/* Static sidebar for desktop */}
          <div className="hidden lg:fixed lg:inset-y-0 lg:z-30 lg:flex lg:w-60 lg:flex-col">
            {/* Sidebar component, swap this element with another sidebar if you like */}
            <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-[#F7F7F7] px-6 pb-4 pt-2">
              <Link href="/" className="flex h-16 shrink-0 items-center">
                <Image src={Logo} alt="Logo DreamKeys" className="w-52" />
              </Link>
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  <li>
                    <ul role="list" className="-mx-2 space-y-2">
                      {navigation.map((item) =>
                        !userProfile?.onboarding_completed &&
                        item.name === 'Inscription' ? (
                          <li key={item.name}>
                            <Link
                              href={item.href}
                              className={classNames(
                                'text-blackDK group flex items-center gap-x-4 rounded-md bg-gray-50 p-4 text-sm font-semibold leading-normal',
                              )}
                            >
                              <item.icon
                                className={classNames(
                                  'text-blackDK h-6 w-6 shrink-0 font-semibold',
                                )}
                                aria-hidden="true"
                              />
                              {item.name}
                            </Link>
                          </li>
                        ) : !userProfile?.onboarding_completed ? (
                          <li key={item.name}>
                            <button
                              className={classNames(
                                'group flex cursor-not-allowed items-center gap-x-4 rounded-md p-4 text-left text-sm font-semibold leading-normal opacity-40 hover:bg-transparent hover:text-[#646464]',
                              )}
                            >
                              <item.icon
                                className={classNames('h-6 w-6 shrink-0')}
                                aria-hidden="true"
                              />
                              {item.name}
                            </button>
                          </li>
                        ) : (
                          <li key={item.name}>
                            <Link
                              href={item.href}
                              className={classNames(
                                item.href === pathname &&
                                  'text-blackDK bg-white font-semibold',
                                item.name === 'Inscription' && 'hidden',
                                'text-blackDK group flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-white',
                              )}
                            >
                              <item.icon
                                className={classNames(
                                  'h-6 w-6 shrink-0',
                                  item.href === pathname && 'text-blackDK',
                                )}
                                aria-hidden="true"
                              />
                              {item.name}
                            </Link>
                          </li>
                        ),
                      )}
                      <li className="border-blackDK border-t-[0.5px]">
                        {!userProfile?.onboarding_completed ? (
                          <button className="group flex w-full cursor-not-allowed items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal opacity-40 hover:bg-transparent">
                            <Bars3Icon
                              className="h-6 w-6 shrink-0 "
                              aria-hidden="true"
                            />
                            Menu
                          </button>
                        ) : (
                          <div
                            className="flex cursor-pointer items-center justify-between p-4 hover:bg-white"
                            onClick={() => setMenuOpen(!menuOpen)}
                          >
                            <div className="text-blackDK hover:text-blackDK group flex w-full items-center gap-x-4 rounded-md text-sm font-semibold leading-normal hover:bg-white">
                              <Bars3Icon
                                className="text-blackDK group-hover:text-blackDK h-6 w-6 shrink-0"
                                aria-hidden="true"
                              />
                              Menu
                            </div>
                            <ChevronRightIcon
                              className="h-4 w-4 shrink-0 text-[#C2C2C2] group-hover:text-[#C2C2C2]"
                              aria-hidden="true"
                            />
                          </div>
                        )}
                      </li>
                    </ul>
                  </li>

                  <li className="mt-auto border-t border-gray-200 pt-4">
                    {!userProfile?.onboarding_completed ? (
                      <button
                        className={classNames(
                          'group -mx-2 flex cursor-not-allowed items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal opacity-40',
                        )}
                      >
                        <Cog6ToothIcon
                          className="h-6 w-6 shrink-0 text-gray-400 "
                          aria-hidden="true"
                        />
                        Mes préférences
                      </button>
                    ) : (
                      <Link
                        href="/user/owner/edit/notifications/"
                        className={classNames(
                          pathname === '/user/owner/edit/notifications'
                            ? 'text-blackDK bg-white'
                            : 'hover:bg-white',
                          'text-blackDK group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal',
                        )}
                      >
                        <Cog6ToothIcon
                          className="text-blackDK h-6 w-6 shrink-0"
                          aria-hidden="true"
                        />
                        Mes préférences
                      </Link>
                    )}
                    {/* TODO: delete if not needed anymore */}
                    {/* <button
                      onClick={handleSignOut}
                      className="group -mx-2 flex gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK"
                    >
                      Se déconnecter
                    </button> */}
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          <div className="lg:pl-60">
            {/* TODO: delete after 'Mes interlocuteurs' v2 has been implemented in the menu sidebar */}

            {/* <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">

              {!userProfile?.onboarding_completed ? (
                <Menu as="div" className="hidden cursor-not-allowed opacity-40 sm:relative sm:block">
                  <Menu.Button className="flex cursor-not-allowed items-center p-1.5">
                    <span className="sr-only">Open user menu</span>
                    <img
                      className="h-8 w-8 rounded-full bg-gray-50"
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt=""
                    />
                    <span className="hidden lg:flex lg:items-center">
                      <span className="ml-4 text-sm leading-6 " aria-hidden="true">
                        Mes interlocuteurs dédiés
                      </span>
                      <ChevronDownIcon className="ml-2 h-5 w-5 text-gray-400" aria-hidden="true" />
                    </span>
                  </Menu.Button>
                </Menu>
              ) : (
                <Menu as="div" className="hidden sm:relative sm:block">
                  <Menu.Button className="flex items-center p-1.5">
                    <span className="sr-only">Open user menu</span>
                    <img
                      className="h-8 w-8 rounded-full bg-gray-50"
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                      alt=""
                    />
                    <span className="hidden lg:flex lg:items-center">
                      <span className="ml-4 text-sm leading-6 " aria-hidden="true">
                        Mes interlocuteurs dédiés
                      </span>
                      <ChevronDownIcon className="ml-2 h-5 w-5 text-gray-400" aria-hidden="true" />
                    </span>
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute -left-8 z-10 mt-2.5 w-[375px] origin-top-right bg-white shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
                      <Menu.Item>
                        <CommercialExpert userPublishedPropertiesIds={userPublishedPropertiesIds} />
                      </Menu.Item>
                      <Menu.Item>
                        <RentalExpert
                          userPublishedPropertiesIds={userPublishedPropertiesIds}
                          userRentedPropertiesIds={userRentedPropertiesIds}
                        />
                      </Menu.Item>
                      <Menu.Item>
                        <RentalManagementExpert userRentedPropertiesIds={userRentedPropertiesIds} />
                      </Menu.Item>
                    </Menu.Items>
                  </Transition>
                </Menu>
              )}

              {!userProfile?.onboarding_completed ? (
                <>
                  <div className="h-6 w-px bg-gray-200 opacity-40 lg:hidden" aria-hidden="true" />

                  <div className="flex flex-1 gap-x-4 self-stretch opacity-40 lg:gap-x-6">
                    <div className="flex items-center gap-x-4 lg:gap-x-6">
                      <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />
                      <div className="-m-2.5 cursor-not-allowed p-2.5 text-gray-400">
                        <span className="sr-only">Voir les notifications</span>
                        <BellIcon className="h-6 w-6" aria-hidden="true" />
                      </div>
                    </div>
                  </div>

                  <button onClick={handleOnDashboardSwitchClick} className="hidden py-2 sm:block ">
                    Mon dashboard locataire
                  </button>
                  <button className="hidden cursor-not-allowed py-2 opacity-40 sm:block">Mettre en vente un logement</button>
                  <button className="cursor-not-allowed rounded-full border-2 border-greenDK px-4 py-2 font-semibold text-greenDK opacity-40">
                    Ajouter un logement
                  </button>
                </>
              ) : (
                <>
                  <div className="h-6 w-px bg-gray-200 lg:hidden" aria-hidden="true" />

                  <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                    <div className="flex items-center gap-x-4 lg:gap-x-6">
                      <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />
                      <Link href="/user/owner/notifications" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
                        <span className="sr-only">Voir les notifications</span>
                        <BellIcon className="h-6 w-6" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <button onClick={handleOnDashboardSwitchClick} className="hidden py-2 transition hover:text-greenDK sm:block">
                    Mon dashboard locataire
                  </button>
                  <Link
                    href={userProfile.current_create_property_page}
                    className="rounded-full border-2 border-greenDK px-4 py-2 font-semibold text-greenDK transition hover:bg-greenDK hover:text-white"
                  >
                    Ajouter un logement
                  </Link>
                </>
              )}
            </div> */}

            <main className={` ${menuOpen ? 'blur-sm' : ''}`}>
              <div className="pt-[65px]">{children}</div>
            </main>

            {menuOpen ? (
              <MenuItems
                setMenuOpen={() => setMenuOpen(!menuOpen)}
                setIconClick={() => {
                  setMenuOpen(false);
                }}
                router={router}
                userPublishedPropertiesIds={userPublishedPropertiesIds}
                userRentedPropertiesIds={userRentedPropertiesIds}
              />
            ) : null}
          </div>
        </div>
        {displaySellPropertyModal && (
          <SellPropertyModal
            openModal={openModal}
            setOpenModal={setOpenModal}
            onXMarkIconClick={(e) => {
              setOpenModal(false);
            }}
          />
        )}
        <ShadcnDialog
          open={firstVisitDialog}
          onOpenChange={() => setFirstVisitDialog(false)}
        >
          <DialogContent className="flex flex-col items-center">
            <DialogHeader className="text-greenDK">
              <DialogTitle className="text-center text-xl">
                Bienvenue sur votre dashboard propriétaire
              </DialogTitle>
            </DialogHeader>
            <div className="text-center">
              {/* <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci quo necessitatibus voluptates, amet dignissimos
              cupiditate numquam illo fugit distinctio sint quod, atque animi! Voluptate id repellendus tempora cupiditate
              voluptatum voluptatibus.
            </p> */}
            </div>
            <DialogFooter>
              <Button
                type="submit"
                onClick={() => setFirstVisitDialog(false)}
                className="rounded-full"
              >
                Poursuivre
              </Button>
            </DialogFooter>
          </DialogContent>
        </ShadcnDialog>
      </div>
    </>
  );
}

const MenuItems = ({
  setMenuOpen,
  setIconClick,
  router,
  userPublishedPropertiesIds,
  userRentedPropertiesIds,
}) => {
  const { toggleTab } = useLayoutSlideOverStore();
  return (
    <div onClick={setMenuOpen} className="fixed inset-0 h-full">
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="text-blackDK fixed bottom-0 z-50 h-full w-full overflow-auto bg-white pb-5 pt-20 shadow-[0_10px_20px_#0066511a] sm:w-[375px] lg:left-60"
      >
        <div className="mb-4 flex items-center justify-between border-b px-4 pb-4 lg:hidden">
          <h3 className="text-xl font-semibold lg:text-2xl">Menu</h3>
          <XMarkIcon
            onClick={setMenuOpen}
            className="h-6 w-6 cursor-pointer"
            aria-hidden="true"
          />
        </div>
        <div className="border-b px-4 pb-4">
          <DialogMyDedicatedContacts>
            <div>
              <CommercialExpert
                userPublishedPropertiesIds={userPublishedPropertiesIds}
              />
              <RentalExpert
                userPublishedPropertiesIds={userPublishedPropertiesIds}
                userRentedPropertiesIds={userRentedPropertiesIds}
              />
              <RentalManagementExpert
                userRentedPropertiesIds={userRentedPropertiesIds}
              />
            </div>
          </DialogMyDedicatedContacts>
        </div>
        <div className="mt-4 space-y-4 lg:mt-6 lg:space-y-6">
          <div className="space-y-2 px-4">
            <h1 className="text-lg font-semibold lg:text-xl">Logements</h1>
            <div className="flex gap-2">
              <div className="w-full">
                <Logement
                  onLogementIconClick={() => {
                    router.push('/user/owner/properties');
                    setIconClick();
                  }}
                />
              </div>
              <div className="w-full">
                <Incident
                  onIncidentIconClick={() => {
                    router.push('/user/owner/interventions');
                    setIconClick();
                  }}
                />
              </div>
            </div>
          </div>
          <div className="space-y-2 px-4">
            <h1 className="text-lg font-semibold lg:text-xl">Mes finances</h1>
            <div className="flex gap-2">
              <div className="w-full">
                <Virement
                  onVirementIconClick={() => {
                    router.push('/user/owner/finances/received-transfers');
                    setIconClick();
                  }}
                />
              </div>
              <div className="w-full">
                <Prelevement
                  onPrelevementIconClick={() => {
                    router.push('/user/owner/finances/levies');
                    setIconClick();
                  }}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="w-full">
                <Parrainage
                  onParrainageIconClick={() => {
                    // router.push("/user/owner/parrainage");
                    toggleTab(
                      LayoutSlideOverTabs.PROFILE,
                      LayoutSlideOverSections.SPONSORSHIP,
                    );
                    setIconClick();
                  }}
                />
              </div>
              <div className="w-full">
                <Partenaires
                  onPartenairesIconClick={() => {
                    router.push('/user/owner/partners');
                    setIconClick();
                  }}
                />
              </div>
            </div>
            <DialogGetMyGift />
          </div>

          <div className="space-y-2 px-4">
            <h1 className="text-lg font-semibold lg:text-xl">Mes outils</h1>
            <div className="flex gap-2">
              <div className="w-full">
                <Support
                  onSupportIconClick={() => {
                    toggleTab(LayoutSlideOverTabs.HELP);
                    setIconClick();
                  }}
                />
              </div>
              <div className="w-full">
                <Ressources
                  onRessourcesIconClick={() => {
                    // router.push("");
                    setIconClick();
                  }}
                />
              </div>
            </div>
          </div>
          <div className="space-y-2 px-4">
            <h1 className="text-lg font-semibold lg:text-xl">
              Mes préférences
            </h1>
            <div className="flex gap-2">
              <div className="w-full">
                <RIBEtOffre
                  onRIBEtOffreIconClick={() => {
                    router.push('/user/owner/edit/payment-details');
                    setIconClick();
                  }}
                />
              </div>
              <div className="w-full">
                <NotificationsSettings
                  onNotificationsSettingsIconClick={() => {
                    // router.push("/user/owner/edit/notifications");
                    toggleTab(LayoutSlideOverTabs.NOTIFICATIONS);
                    setIconClick();
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function DialogMyDedicatedContacts({ children }) {
  return (
    <ShadcnDialog>
      <DialogTrigger asChild className="cursor-pointer">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AvatarComp
              classnames="h-9 w-9 text-white text-sm"
              avatarFallbackClassnames="bg-pinkDK"
              // TODO:
              // initials={`${dedicatedContact?.first_name.charAt(0)}${dedicatedContact?.last_name.charAt(0)}`}
              initials="WL"
            />
            <p className="text-lg font-semibold lg:text-xl">
              Mes interlocuteurs dédiés
            </p>
          </div>
          <ChevronDownIcon
            className="text-blackDK h-6 w-6 shrink-0"
            aria-hidden="true"
          />
        </div>
      </DialogTrigger>
      <DialogContent className="">{children}</DialogContent>
    </ShadcnDialog>
  );
}

function DialogGetMyGift() {
  return (
    <ShadcnDialog>
      <DialogTrigger asChild>
        <div className="border-blackDK flex cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border-2 bg-[#FFF8FA] p-4">
          <Image src={GiftIcon} alt="Get My Gift Icon" className="w-10" />

          <div className="flex flex-col text-center text-sm font-medium leading-tight">
            <p>Récupérer mon cadeau</p>
            <p className="text-xs font-light">Expire dans 6 jours</p>
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogTitle className="text-blackDK text-center">
          Coming Soon
        </DialogTitle>
        {/* <DialogHeader>
          <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" defaultValue="Pedro Duarte" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="username" className="text-right">
              Username
            </Label>
            <Input id="username" defaultValue="@peduarte" className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save changes</Button>
        </DialogFooter> */}
      </DialogContent>
    </ShadcnDialog>
  );
}

function CommercialExpert({ userPublishedPropertiesIds }) {
  const [copySuccess, setCopySuccess] = useState('');

  const handleCopyClick = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopySuccess('Copied!');
    } catch (err) {
      setCopySuccess('Failed to copy!');
    }
  };

  const userHasPublishedProperties = userPublishedPropertiesIds.length > 0;
  // const userHasPublishedProperties = false;

  return (
    <div
      className={classNames(
        'flex items-center space-x-5 py-3 text-sm leading-6 ',
        userHasPublishedProperties
          ? 'border-grayDK'
          : 'border-greenDK border-l-4 border-t',
      )}
    >
      <img
        className="h-14 w-14 rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />
      <div className="space-y-2">
        <div className="text-blackDK">
          {userHasPublishedProperties ? null : (
            <h3 className="text-xl leading-tight">William Luthi</h3>
          )}
          <p className="text-lg leading-tight">Expert commercial</p>
          {userHasPublishedProperties ? null : (
            <p className="text-lg leading-tight">+33 6 26 34 60 92</p>
          )}
        </div>
        <p className="text-grayDK text-sm">
          Vous accompagne lorsque vous nous confiez un logement
        </p>
        {userHasPublishedProperties ? null : (
          <div className="text-greenDK flex items-center justify-between text-center font-semibold">
            <button
              onClick={() => handleCopyClick('william@dreamkeys.com')}
              className="border-greenDK rounded-full border-2 px-3 py-1"
            >
              {copySuccess ? 'Copié!' : "Copier l'email"}
            </button>
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-greenDK rounded-full border-2 px-3 py-1"
            >
              Prendre RDV
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function RentalExpert({ userPublishedPropertiesIds, userRentedPropertiesIds }) {
  const [copySuccess, setCopySuccess] = useState('');

  const handleCopyClick = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopySuccess('Copied!');
    } catch (err) {
      setCopySuccess('Failed to copy!');
    }
  };

  const userHasPublishedAndNoRentedProperties =
    userPublishedPropertiesIds.length > 0 &&
    userRentedPropertiesIds.length === 0;

  return (
    <div
      className={classNames(
        'flex items-center space-x-5 py-3 text-sm leading-6 ',
        userHasPublishedAndNoRentedProperties
          ? 'border-pinkDK border-2'
          : 'border-grayDK border-t',
      )}
    >
      <img
        className="h-14 w-14 rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />
      <div className="space-y-2">
        <div className="text-blackDK">
          {userHasPublishedAndNoRentedProperties ? (
            <h3 className="text-xl leading-tight">William Luthi</h3>
          ) : null}
          <p className="text-lg leading-tight">Expert en location</p>
          {userHasPublishedAndNoRentedProperties ? (
            <p className="text-lg leading-tight">+33 6 26 34 60 92</p>
          ) : null}
        </div>
        <p className="text-grayDK text-sm">
          S'occupe de trouver vos futurs locataires
        </p>
        {userHasPublishedAndNoRentedProperties ? (
          <div className="text-greenDK flex items-center justify-between text-center font-semibold">
            <button
              onClick={() => handleCopyClick('william@dreamkeys.com')}
              className="border-greenDK rounded-full border-2 px-3 py-1"
            >
              {copySuccess ? 'Copié!' : "Copier l'email"}
            </button>
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-greenDK rounded-full border-2 px-3 py-1"
            >
              Prendre RDV
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function RentalManagementExpert({ userRentedPropertiesIds }) {
  const [copySuccess, setCopySuccess] = useState('');

  const handleCopyClick = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopySuccess('Copied!');
    } catch (err) {
      setCopySuccess('Failed to copy!');
    }
  };

  const userHasRentedProperties = userRentedPropertiesIds.length > 0;

  return (
    <div
      className={classNames(
        'flex items-center gap-5 p-4 text-sm leading-6',
        userHasRentedProperties
          ? 'border-pinkDK border-2'
          : 'border-grayDK border-t',
      )}
    >
      <img
        className="h-14 min-w-[56px] rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />

      <div className="w-full space-y-2">
        <div className="text-blackDK">
          {userHasRentedProperties ? (
            <h3 className="text-xl leading-tight">William Luthi</h3>
          ) : null}
          <p className="text-lg leading-tight">Gestionnaire</p>
          {userHasRentedProperties ? (
            <p className="text-lg leading-tight">+33 6 26 34 60 92</p>
          ) : null}
        </div>
        <p className="text-grayDK text-sm">
          Attribué après la mise en location, pour gérer votre bien au quotidien
        </p>
        {userHasRentedProperties ? (
          <div className="text-greenDK flex items-center justify-between gap-4 text-center font-semibold">
            <button
              onClick={() => handleCopyClick('william@dreamkeys.com')}
              className="bg-pinkDK w-full rounded-full px-3 py-2 text-white"
            >
              {copySuccess ? 'Copié!' : "Copier l'email"}
            </button>
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pinkDK w-full rounded-full px-3 py-2 text-white"
            >
              Prendre RDV
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
