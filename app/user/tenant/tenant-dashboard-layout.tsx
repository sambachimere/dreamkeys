'use client';

import { Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { Dialog, Transition } from '@headlessui/react';
import {
  Bars3Icon,
  XMarkIcon,
  CircleStackIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import {
  HomeIcon,
  KeyIcon,
  UserIcon,
  WrenchScrewdriverIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/solid';

import Logo from '@/public/logos/logo.png';
import {
  LucideIconHandshake,
  SVGTenantHome,
  SVGTenantApplications,
  SVGTenantApplicants,
  SVGTenantPartners,
  NavSVGIncident,
} from '@/components/ui/custom/svgs/svg-icons';

import { LinkingPerkModal } from '@/components/ui/custom/modals/linking-perk-modal';
import { QuestionModal } from '@/components/ui/custom/modals/question-modal';
import { Button } from '@/components/ui/button';
import {
  Dialog as ShadcnDialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { updateUserProfileByUserId } from '@/services/client/profile-service';
import { useProfilesStore } from '@/stores/ProfilesStore';
import { createClient } from '@/lib/supabase/client';
import { Database } from '@/types/database/schema';
import { UserTypes } from '@/types/database/UserTypes';
import { TenantHeader } from '@/components/views/tenant/tenant-header';
import { TenantSlideOver } from '@/components/views/tenant/tenant-slide-over';
import {
  LayoutSlideOverTabs,
  useLayoutSlideOverStore,
} from '@/stores/layout-slide-over-store';

const navigation = [
  { name: 'Accueil', href: '/user/tenant', icon: HomeIcon, current: true },
  {
    name: 'Candidatures',
    href: '/user/tenant/applications',
    icon: KeyIcon,
    current: false,
  },
  {
    name: 'Dossier locatif',
    href: '/user/tenant/applicants',
    icon: UserIcon,
    current: false,
  },
  {
    name: 'Mes Incidents',
    href: '/user/tenant/interventions',
    icon: WrenchScrewdriverIcon,
    current: false,
  },
  {
    name: 'Nos partenaires',
    href: '/user/tenant/partners',
    icon: LucideIconHandshake,
    current: false,
  },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function TenantDashboardLayout({
  children,
  session,
  applications,
  lastValidatedApplication,
  godsons
}) {
  const { toggleTenantTab } = useLayoutSlideOverStore();
  const router = useRouter();
  const supabase = createClient();
  const pathname = usePathname();

  const [userProfile, fetchUserProfile] = useProfilesStore((state) => [
    state.userProfile,
    state.fetchUserProfile,
  ]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Modals states
  const [displayLinkingPerkModal, setDisplayLinkingPerkModal] = useState(false);
  const [displayQuestionModal, setDisplayQuestionModal] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [firstVisitDialog, setFirstVisitDialog] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    initialLoad();
  }, [session]);

  useEffect(() => {
    const firstVisit = userProfile?.first_visit_second_dashboard;
    const userType = userProfile?.type;
    const firstTenantDashboardVisit =
      firstVisit &&
      userType === UserTypes.OWNER &&
      pathname.includes('/user/tenant');

    if (firstTenantDashboardVisit) {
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
  }, [userProfile]);

  async function initialLoad() {
    await fetchUserProfile({ userId: session.user.id });
  }

  function handleOnDashboardSwitchClick() {
    if (!userProfile?.onboarding_completed) {
      router.push(userProfile?.current_create_property_page);
    } else {
      router.push('/user/owner');
    }
  }

  function handleOnLinkingPerkClick() {
    setOpenModal(true);
    setDisplayQuestionModal(false);
    setDisplayLinkingPerkModal(true);
  }

  function handleOnQuestionClick() {
    setOpenModal(true);
    setDisplayLinkingPerkModal(false);
    setDisplayQuestionModal(true);
  }

  async function handleSignOut() {
    // console.log("updateLastActiveDashboard --> userProfile: ", userProfile);
    try {
      await updateUserProfileByUserId({
        userId: userProfile?.profile_id,
        updateParams: {
          ...userProfile,
          last_active_dashboard: 'tenant',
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
      <TenantHeader
        userProfile={userProfile}
        setSidebarOpen={() => setSidebarOpen(true)}
        openNotificationsTab={() =>
          toggleTenantTab(LayoutSlideOverTabs.NOTIFICATIONS)
        }
        openHelpTab={() => toggleTenantTab(LayoutSlideOverTabs.HELP)}
        openProfileTab={() => toggleTenantTab(LayoutSlideOverTabs.PROFILE)}
      />
      <TenantSlideOver userProfile={userProfile} godsons={godsons}/>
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
                              {navigation
                                .filter((item) =>
                                  !lastValidatedApplication
                                    ? item.href !== '/user/tenant/interventions'
                                    : true,
                                )
                                .map((item) => (
                                  <li
                                    key={item.name}
                                    className={classNames(
                                      applications.length === 0 &&
                                        item.href ===
                                          '/user/tenant/interventions'
                                        ? 'hidden'
                                        : '',
                                    )}
                                  >
                                    <div
                                      onClick={() => {
                                        router.push(item.href);
                                        setSidebarOpen(false);
                                      }}
                                      // TODO: delete if not needed anymore
                                      // className={classNames(
                                      //   item.href === pathname
                                      //     ? "bg-gray-50 text-greenDK"
                                      //     : "hover:bg-gray-50 hover:text-greenDK",
                                      //   "group flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold  leading-normal",
                                      // )}
                                      className={classNames(
                                        item.href === pathname && 'bg-white',
                                        'text-blackDK group flex w-full items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-white',
                                      )}
                                    >
                                      <item.icon
                                        // TODO: delete if not needed anymore
                                        // className={classNames(
                                        //   item.href === pathname ? "text-greenDK" : "text-gray-400 group-hover:text-greenDK",
                                        //   "h-6 w-6 shrink-0",
                                        // )}
                                        className={classNames(
                                          'h-6 w-6 shrink-0',
                                          item.href === pathname &&
                                            'text-blackDK',
                                        )}
                                        aria-hidden="true"
                                      />
                                      {item.name}
                                    </div>
                                  </li>
                                ))}
                              {/* TODO: implement new UI and only display when user has also onboarded as an owner */}
                              {/* <li className="p-2">
                                <button
                                  onClick={handleOnDashboardSwitchClick}
                                  className="border border-greenDK px-5 py-2 text-center text-sm font-semibold leading-normal text-greenDK transition hover:text-greenDK"
                                >
                                  Mon dashboard propriétaire
                                </button>
                              </li> */}
                            </ul>
                          </li>

                          <li className="border-t-blackDK mt-auto border-t-[0.5px] pt-4">
                            <div
                              onClick={() => {
                                router.push('/user/tenant/edit');
                                setSidebarOpen(false);
                              }}
                              className={`${
                                pathname === '/user/tenant/edit'
                                  ? 'bg-white'
                                  : ''
                              } border-top text-blackDK group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal`}
                            >
                              <Cog6ToothIcon
                                // className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
                                className="text-blackDK h-6 w-6 shrink-0 "
                                aria-hidden="true"
                              />
                              Mes préférences
                            </div>

                            {/* TODO: delete after new logout button has been implement in the v2 slide-over */}
                            {/* <button
                              className="group -mx-2 flex gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK"
                              onClick={handleSignOut}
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
            {/* <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white px-6 pb-4 pt-2"> */}
            <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-[#F7F7F7] px-6 pb-4 pt-2">
              <Link href="/" className="flex h-16 shrink-0 items-center">
                <Image src={Logo} alt="Logo DreamKeys" className="w-52" />
              </Link>
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  <li>
                    <ul role="list" className="-mx-2 space-y-2">
                      {navigation
                        .filter((item) =>
                          !lastValidatedApplication
                            ? item.href !== '/user/tenant/interventions'
                            : true,
                        )
                        .map((item) => (
                          <li
                            key={item.name}
                            className={classNames(
                              applications.length === 0 &&
                                item.href === '/user/tenant/interventions'
                                ? 'hidden'
                                : '',
                            )}
                          >
                            <Link
                              href={item.href}
                              className={classNames(
                                item.href === pathname &&
                                  'text-blackDK bg-white font-semibold',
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
                        ))}
                      {/* <li className="border-t-[0.5px] border-blackDK">
                        {!userProfile?.onboarding_completed ? (
                          <button className="group flex w-full cursor-not-allowed items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal opacity-40 hover:bg-transparent">
                            <Bars3Icon className="h-6 w-6 shrink-0 " aria-hidden="true" />
                            Menu
                          </button>
                        ) : (
                          <div
                            className="flex cursor-pointer items-center justify-between p-4 hover:bg-white"
                            onClick={() => setMenuOpen(!menuOpen)}
                          >
                            <div className="group flex w-full items-center gap-x-4 rounded-md text-sm font-semibold leading-normal text-blackDK hover:bg-white hover:text-blackDK">
                              <Bars3Icon className="h-6 w-6 shrink-0 text-blackDK group-hover:text-blackDK" aria-hidden="true" />
                              Menu
                            </div>
                            <ChevronRightIcon
                              className="h-4 w-4 shrink-0 text-[#C2C2C2] group-hover:text-[#C2C2C2]"
                              aria-hidden="true"
                            />
                          </div>
                        )}
                      </li> */}
                    </ul>
                  </li>

                  <li className="mt-auto border-t border-gray-200 pt-4">
                    <Link
                      href="/user/tenant/edit"
                      // className={`${
                      //   pathname === "/user/tenant/edit" ? "bg-gray-50 text-greenDK" : ""
                      // } border-top group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK`}
                      className={classNames(
                        pathname === '/user/owner/edit/notifications'
                          ? 'text-blackDK bg-white'
                          : 'hover:bg-white',
                        'text-blackDK group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal',
                      )}
                    >
                      <Cog6ToothIcon
                        // className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
                        className="text-blackDK h-6 w-6 shrink-0"
                        aria-hidden="true"
                      />
                      Mes préférences
                    </Link>
                    {/* TODO: delete if not needed anymore */}
                    {/* <button
                      className="group -mx-2 flex gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK"
                      onClick={handleSignOut}
                    >
                      Se déconnecter
                    </button> */}
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          <div className="lg:pl-60">
            {/* TODO: delete if not needed anymore */}
            {/* <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
              <button type="button" className="-m-2.5 p-2.5 text-gray-700 lg:hidden" onClick={() => setSidebarOpen(true)}>
                <span className="sr-only">Open sidebar</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>

              <div className="flex flex-1"></div>

              <button onClick={handleOnDashboardSwitchClick} className="hidden py-2 transition hover:text-greenDK sm:block">
                Mon dashboard propriétaire
              </button>
              <button onClick={handleOnLinkingPerkClick} className="hidden py-2 transition hover:text-greenDK sm:block">
                Économisez 150€ sur votre loyer
              </button>
              <button
                onClick={handleOnQuestionClick}
                className="rounded-full border-2 border-greenDK px-4 py-2 font-semibold text-greenDK transition hover:bg-greenDK hover:text-white"
              >
                Une question ?
              </button>
            </div> */}

            <main className={`${menuOpen ? 'blur-sm' : ''}`}>
              <div className="pt-[65px]">{children}</div>
            </main>
          </div>
        </div>
        {displayLinkingPerkModal && (
          <LinkingPerkModal
            openModal={openModal}
            setOpenModal={setOpenModal}
            onXMarkIconClick={(e) => {
              setOpenModal(false);
            }}
          />
        )}
        {displayQuestionModal && (
          <QuestionModal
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
          <DialogContent className=" flex flex-col items-center">
            <DialogHeader className="text-greenDK">
              <DialogTitle className="text-center text-xl">
                Bienvenue sur votre dashboard locataire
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
