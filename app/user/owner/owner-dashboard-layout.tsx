"use client";

import { Fragment, useEffect, useState } from "react";
import { Dialog, Menu, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  BellIcon,
  Cog6ToothIcon,
  AdjustmentsHorizontalIcon,
  HomeIcon,
  XMarkIcon,
  HomeModernIcon,
  BanknotesIcon,
  FolderIcon,
} from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/UI/button";
import { Dialog as ShadcnDialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/UI/dialog";

import Logo from "@/public/logo.png";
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
} from "@/components/UI/LiensRapides";
import { usePathname, useRouter } from "next/navigation";

import { CreatePropertyModal } from "@/components/UI/Modal/CreatePropertyModal";
import { SellPropertyModal } from "@/components/UI/Modal/SellPropertyModal";
import { useProfilesStore } from "@/stores/ProfilesStore";
import { updateUserProfileByUserId } from "@/services/client/profile-service";
import { Database } from "@/types/database/schema";
import { UserTypes } from "@/types/database/UserTypes";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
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
  const [userProfile, setUserProfile] = useState(profile);
  const [firstVisitDialog, setFirstVisitDialog] = useState(false);

  // console.log("OwnerDashboardLayout -> pathname: ", pathname);

  const navigation = [
    { name: "Inscription", href: userProfile.last_onboarding_page, icon: AdjustmentsHorizontalIcon, current: true },
    { name: "Accueil", href: "/user/owner", icon: HomeIcon, current: true },
    { name: "Logements", href: "/user/owner/properties", icon: HomeModernIcon, current: false },
    // { name: "Candidatures", href: "/user/owner/applications", icon: FolderIcon, current: false },
    { name: "Recherche de locataire", href: "/user/owner/tenant-search", icon: FolderIcon, current: false },
    { name: "Finances", href: "/user/owner/finances", icon: BanknotesIcon, current: false },
  ];

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Modals states
  const [openModal, setOpenModal] = useState(false);
  const [displaySellPropertyModal, setdisplaySellPropertyModal] = useState(false);
  const [displayCreatePropertyModal, setdisplayCreatePropertyModal] = useState(false);

  useEffect(() => {
    const firstVisit = userProfile?.first_visit_second_dashboard;
    const userType = userProfile?.type;
    const firstOwnerDashboardVisit = firstVisit && userType === UserTypes.TENANT && pathname.includes("/user/owner");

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

  useEffect(() => {
    if (userProfile.first_connection) {
      router.push("/user/premiere-connexion");
    } else if (!userProfile.onboarding_completed) {
      router.push(`${userProfile.last_onboarding_page}`);
    } else if (userProfile.onboarding_completed && pathname === userProfile.last_onboarding_page) {
      router.push("/user/owner");
    }
  }, [userProfile]);

  async function copyTextToClipboard(text) {
    if ("clipboard" in navigator) {
      return await navigator.clipboard.writeText(text);
    } else {
      return document.execCommand("copy", true, text);
    }
  }

  function handleOnDashboardSwitchClick() {
    router.push("/user/tenant");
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
        ? { ...userProfile, last_onboarding_page: pathname, last_active_dashboard: "owner" }
        : { ...userProfile, last_active_dashboard: "owner" };
      await updateUserProfileByUserId({
        userId: userProfile?.profile_id,
        updateParams: {
          ..._updateProfile,
        },
      });

      await supabase.auth.signOut();

      router.push("/");
      // router.refresh();
    } catch (error) {
      alert("Erreur lors de la mise à jour du dashboard actif");
      console.warn(error);
    }
  }

  return (
    <>
      <div>
        <Transition.Root show={sidebarOpen} as={Fragment}>
          <Dialog as="div" className="relative z-50 lg:hidden" onClose={setSidebarOpen}>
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
                      <button type="button" className="-m-2.5 p-2.5" onClick={() => setSidebarOpen(false)}>
                        <span className="sr-only">Close sidebar</span>
                        <XMarkIcon className="h-6 w-6 text-white" aria-hidden="true" />
                      </button>
                    </div>
                  </Transition.Child>
                  {/* Sidebar component, swap this element with another sidebar if you like */}
                  <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white pt-5 px-6 pb-4">
                    <Link href="/" className="flex h-16 shrink-0 items-center">
                      <Image src={Logo} alt="Logo DreamKeys" className="w-52" />
                    </Link>
                    <nav className="flex flex-1 flex-col">
                      <ul role="list" className="flex flex-1 flex-col gap-y-7">
                        <li>
                          <ul role="list" className="-mx-2 space-y-1">
                            {navigation.map((item) =>
                              !userProfile?.onboarding_completed && item.name === "Inscription" ? (
                                <li key={item.name}>
                                  <button
                                    onClick={() => {
                                      router.push(item.href);
                                      setSidebarOpen(false);
                                    }}
                                    className={classNames(
                                      "w-full bg-gray-50 text-greenDK group flex items-center gap-x-4 rounded-md text-sm leading-normal font-semibold p-4"
                                    )}
                                  >
                                    <item.icon className={classNames("h-6 w-6 shrink-0 text-greenDK")} aria-hidden="true" />
                                    {item.name}
                                  </button>
                                </li>
                              ) : !userProfile?.onboarding_completed ? (
                                <li key={item.name}>
                                  <button
                                    className={classNames(
                                      "w-full opacity-40 cursor-not-allowed hover:bg-transparent hover:text-[#646464] group flex items-center gap-x-4 rounded-md text-sm leading-normal font-semibold p-4"
                                    )}
                                  >
                                    <item.icon className={classNames("h-6 w-6 shrink-0")} aria-hidden="true" />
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
                                      item.href === pathname && "bg-gray-50 text-greenDK",
                                      item.name === "Inscription" && "hidden",
                                      "w-full hover:text-greenDK hover:bg-gray-50 group flex items-center gap-x-4 rounded-md text-sm leading-normal font-semibold p-4"
                                    )}
                                  >
                                    <item.icon
                                      className={classNames("h-6 w-6 shrink-0", item.href === pathname && "text-greenDK")}
                                      aria-hidden="true"
                                    />
                                    {item.name}
                                  </button>
                                </li>
                              )
                            )}
                            <li>
                              {!userProfile?.onboarding_completed ? (
                                <button className="group flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold w-full pacity-50 cursor-not-allowed hover:bg-transparent opacity-40">
                                  <Bars3Icon className="h-6 w-6 shrink-0 " aria-hidden="true" />
                                  Menu
                                </button>
                              ) : (
                                <button
                                  onClick={() => {
                                    setMenuOpen(!menuOpen);
                                    setSidebarOpen(false);
                                  }}
                                  className={classNames(
                                    "hover:text-greenDK hover:bg-gray-50",
                                    "group flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold w-full"
                                  )}
                                >
                                  <Bars3Icon
                                    className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
                                    aria-hidden="true"
                                  />
                                  Menu
                                </button>
                              )}
                            </li>
                            <li className="p-2">
                              {/* {!userProfile?.onboarding_completed ? (
                                <button className="opacity-40 py-2  transition px-5 border border-greenDK text-center text-greenDK text-sm leading-normal font-semibold">
                                  Mon dashboard locataire
                                </button>
                              ) : ( */}
                              <button
                                onClick={handleOnDashboardSwitchClick}
                                className="py-2 hover:text-greenDK transition px-5 border border-greenDK text-center text-greenDK text-sm leading-normal font-semibold"
                              >
                                Mon dashboard locataire
                              </button>
                              {/* )} */}
                            </li>
                          </ul>
                        </li>

                        <li className="mt-auto border-t border-gray-200 pt-4">
                          {!userProfile?.onboarding_completed ? (
                            <button
                              className={classNames(
                                "group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold cursor-not-allowed opacity-40"
                              )}
                            >
                              <Cog6ToothIcon className="h-6 w-6 shrink-0 text-gray-400 " aria-hidden="true" />
                              Mes préférences
                            </button>
                          ) : (
                            <div
                              onClick={() => {
                                router.push("/user/owner/edit/notifications");
                                setSidebarOpen(false);
                              }}
                              className={classNames(
                                pathname === "/user/owner/edit/notifications"
                                  ? "bg-gray-50 text-greenDK"
                                  : "hover:text-greenDK hover:bg-gray-50",
                                "group flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold w-full"
                              )}
                            >
                              <Cog6ToothIcon
                                className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
                                aria-hidden="true"
                              />
                              Mes préférences
                            </div>
                          )}

                          <button
                            onClick={handleSignOut}
                            className="group -mx-2 flex gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK"
                          >
                            Se déconnecter
                          </button>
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
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-60 lg:flex-col">
          {/* Sidebar component, swap this element with another sidebar if you like */}
          <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white pt-2 px-6 pb-4">
            <Link href="/" className="flex h-16 shrink-0 items-center">
              <Image src={Logo} alt="Logo DreamKeys" className="w-52" />
            </Link>
            <nav className="flex flex-1 flex-col">
              <ul role="list" className="flex flex-1 flex-col gap-y-7">
                <li>
                  <ul role="list" className="-mx-2 space-y-2">
                    {navigation.map((item) =>
                      !userProfile?.onboarding_completed && item.name === "Inscription" ? (
                        <li key={item.name}>
                          <Link
                            href={item.href}
                            className={classNames(
                              "bg-gray-50 text-greenDK group flex items-center gap-x-4 rounded-md text-sm leading-normal font-semibold p-4"
                            )}
                          >
                            <item.icon className={classNames("h-6 w-6 shrink-0 text-greenDK")} aria-hidden="true" />
                            {item.name}
                          </Link>
                        </li>
                      ) : !userProfile?.onboarding_completed ? (
                        <li key={item.name}>
                          <button
                            className={classNames(
                              "opacity-40 cursor-not-allowed hover:bg-transparent hover:text-[#646464] group flex items-center gap-x-4 rounded-md text-sm leading-normal font-semibold p-4 text-left"
                            )}
                          >
                            <item.icon className={classNames("h-6 w-6 shrink-0")} aria-hidden="true" />
                            {item.name}
                          </button>
                        </li>
                      ) : (
                        <li key={item.name}>
                          <Link
                            href={item.href}
                            className={classNames(
                              item.href === pathname && "bg-gray-50 text-greenDK",
                              item.name === "Inscription" && "hidden",
                              "hover:text-greenDK hover:bg-gray-50 group flex items-center gap-x-4 rounded-md text-sm leading-normal font-semibold p-4"
                            )}
                          >
                            <item.icon
                              className={classNames("h-6 w-6 shrink-0", item.href === pathname && "text-greenDK")}
                              aria-hidden="true"
                            />
                            {item.name}
                          </Link>
                        </li>
                      )
                    )}
                    <li>
                      {!userProfile?.onboarding_completed ? (
                        <button className="group flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold w-full pacity-50 cursor-not-allowed hover:bg-transparent opacity-40">
                          <Bars3Icon className="h-6 w-6 shrink-0 " aria-hidden="true" />
                          Menu
                        </button>
                      ) : (
                        <button
                          onClick={() => setMenuOpen(!menuOpen)}
                          className="hover:text-greenDK hover:bg-gray-50 group flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold w-full"
                        >
                          <Bars3Icon className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK" aria-hidden="true" />
                          Menu
                        </button>
                      )}
                    </li>
                  </ul>
                </li>

                <li className="mt-auto border-t border-gray-200 pt-4">
                  {!userProfile?.onboarding_completed ? (
                    <button
                      className={classNames(
                        "group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold cursor-not-allowed opacity-40"
                      )}
                    >
                      <Cog6ToothIcon className="h-6 w-6 shrink-0 text-gray-400 " aria-hidden="true" />
                      Mes préférences
                    </button>
                  ) : (
                    <Link
                      href="/user/owner/edit/notifications/"
                      className={classNames(
                        pathname === "/user/owner/edit/notifications"
                          ? "bg-gray-50 text-greenDK"
                          : "hover:text-greenDK hover:bg-gray-50",
                        "group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold"
                      )}
                    >
                      <Cog6ToothIcon className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK" aria-hidden="true" />
                      Mes préférences
                    </Link>
                  )}
                  <button
                    onClick={handleSignOut}
                    className="group -mx-2 flex gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK"
                  >
                    Se déconnecter
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="lg:pl-60">
          <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
            <button type="button" className="-m-2.5 p-2.5 text-gray-700 lg:hidden" onClick={() => setSidebarOpen(true)}>
              <span className="sr-only">Open sidebar</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>

            {/* Profile dropdown */}
            {!userProfile?.onboarding_completed ? (
              <Menu as="div" className="hidden sm:block sm:relative opacity-40 cursor-not-allowed">
                <Menu.Button className="flex items-center p-1.5 cursor-not-allowed">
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
              <Menu as="div" className="hidden sm:block sm:relative">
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
                      {/* <div className="flex items-center space-x-5 px-7 py-3 text-sm leading-6 border-l-4 border-t border-greenDK">
                        <img
                          className="h-14 w-14 rounded-full bg-gray-50"
                          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                          alt=""
                        />
                        <div className="space-y-2">
                          <div className="">
                            <h3 className="text-xl leading-tight">William Luthi</h3>
                            <p className="text-lg leading-tight">Expert commercial</p>
                            <p className="text-lg leading-tight">+33 6 26 34 60 92</p>
                          </div>
                          <p className="text-grayDK text-sm">Vous accompagne lorsque vous nous confiez un logement</p>
                          <div className="flex items-center justify-between text-greenDK font-semibold text-center">
                            <button
                              onClick={() => copyTextToClipboard("william@dreamkeys.com")}
                              className="px-3 py-1 border-2 border-greenDK rounded-full"
                            >
                              {isCopied ? "Copié!" : "Copier l'email"}
                            </button>
                            <a
                              href="https://calendly.com/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1 border-2 border-greenDK rounded-full"
                            >
                              Prendre RDV
                            </a>
                          </div>
                        </div>
                      </div> */}
                    </Menu.Item>
                    <Menu.Item>
                      <RentalExpert
                        userPublishedPropertiesIds={userPublishedPropertiesIds}
                        userRentedPropertiesIds={userRentedPropertiesIds}
                      />
                      {/* <div className="flex items-center space-x-5 px-7 py-3 text-sm leading-6 border-t border-l border-grayDK">
                        <img
                          className="h-14 w-14 rounded-full bg-gray-50"
                          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                          alt=""
                        />
                        <div className="space-y-2">
                          <p className="text-lg leading-tight">Expert(e) en location</p>
                          <p className="text-grayDK text-sm">S'occupe de trouver vos futurs locataires</p>
                        </div>
                      </div> */}
                    </Menu.Item>
                    <Menu.Item>
                      <RentalManagementExpert userRentedPropertiesIds={userRentedPropertiesIds} />
                      {/* <div className="flex items-center space-x-5 px-7 py-3 text-sm leading-6 border-t border-l border-grayDK">
                        <img
                          className="h-14 w-14 rounded-full bg-gray-50"
                          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                          alt=""
                        />
                        <div className="space-y-2">
                          <p className="text-lg leading-tight">Gestionnaire</p>
                          <p className="text-grayDK text-sm">
                            Attribué après la mise en location, pour gérer votre bien au quotidien
                          </p>
                        </div>
                      </div> */}
                    </Menu.Item>
                  </Menu.Items>
                </Transition>
              </Menu>
            )}

            {!userProfile?.onboarding_completed ? (
              <>
                {/* Separator */}
                <div className="h-6 w-px bg-gray-200 lg:hidden opacity-40" aria-hidden="true" />

                <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6 opacity-40">
                  <div className="flex items-center gap-x-4 lg:gap-x-6">
                    {/* Separator */}
                    <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />
                    <div className="-m-2.5 p-2.5 text-gray-400 cursor-not-allowed">
                      <span className="sr-only">Voir les notifications</span>
                      <BellIcon className="h-6 w-6" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <button onClick={handleOnDashboardSwitchClick} className="hidden sm:block py-2 ">
                  Mon dashboard locataire
                </button>
                <button className="hidden sm:block py-2 opacity-40 cursor-not-allowed">Mettre en vente un logement</button>
                <button className="border-2 font-semibold border-greenDK text-greenDK rounded-full px-4 py-2 opacity-40 cursor-not-allowed">
                  Ajouter un logement
                </button>
              </>
            ) : (
              <>
                {/* Separator */}
                <div className="h-6 w-px bg-gray-200 lg:hidden" aria-hidden="true" />

                <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
                  <div className="flex items-center gap-x-4 lg:gap-x-6">
                    {/* Separator */}
                    <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />
                    <Link href="/user/owner/notifications" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
                      <span className="sr-only">Voir les notifications</span>
                      <BellIcon className="h-6 w-6" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <button onClick={handleOnDashboardSwitchClick} className="hidden sm:block py-2 hover:text-greenDK transition">
                  Mon dashboard locataire
                </button>
                {/* <button onClick={handleOnSellingAHomeClick} className="hidden sm:block py-2 hover:text-greenDK transition">
                  Mettre en vente un logement
                </button> */}
                <Link
                  href={userProfile.current_create_property_page}
                  className="border-2 font-semibold border-greenDK text-greenDK rounded-full px-4 py-2 hover:bg-greenDK hover:text-white transition"
                >
                  Ajouter un logement
                </Link>
              </>
            )}
          </div>

          {/* <main className={`py-4 ${menuOpen ? "blur-sm" : ""}`}> */}
          <main className={` ${menuOpen ? "blur-sm" : ""}`}>
            <div className="2xl:px-3">{children}</div>
          </main>

          {menuOpen ? (
            <MenuItems
              setMenuOpen={() => setMenuOpen(!menuOpen)}
              setIconClick={() => {
                setMenuOpen(false);
              }}
              router={router}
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
      <ShadcnDialog open={firstVisitDialog} onOpenChange={() => setFirstVisitDialog(false)}>
        <DialogContent className="flex flex-col items-center">
          <DialogHeader className="text-greenDK">
            <DialogTitle className="text-center text-xl">Bienvenue sur votre dashboard propriétaire</DialogTitle>
          </DialogHeader>
          <div className="text-center">
            {/* <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci quo necessitatibus voluptates, amet dignissimos
              cupiditate numquam illo fugit distinctio sint quod, atque animi! Voluptate id repellendus tempora cupiditate
              voluptatum voluptatibus.
            </p> */}
          </div>
          <DialogFooter>
            <Button type="submit" onClick={() => setFirstVisitDialog(false)} className="rounded-full">
              Poursuivre
            </Button>
          </DialogFooter>
        </DialogContent>
      </ShadcnDialog>
    </>
  );
}

const MenuItems = ({ setMenuOpen, setIconClick, router }) => {
  return (
    <div onClick={setMenuOpen} className="fixed inset-0 h-full">
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="z-50 bg-white shadow-[0_10px_20px_#0066511a] pt-20 p-4 h-full w-full sm:w-[375px] sm:left-60 bottom-0 fixed space-y-2 overflow-auto menu"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-semibold">Menu</h3>
          <XMarkIcon onClick={setMenuOpen} className="h-6 w-6 cursor-pointer" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="font-semibold">Logements</h1>
          <div className="flex flex-wrap">
            <div className="mr-2">
              <Logement
                onLogementIconClick={() => {
                  router.push("/user/owner/properties");
                  setIconClick();
                }}
              />
            </div>
            <div className="mr-2">
              <Notification
                onNotificationIconClick={() => {
                  router.push("/user/owner/notifications");
                  setIconClick();
                }}
              />
            </div>
            <div className="mr-2">
              <Incident
                onIncidentIconClick={() => {
                  router.push("/user/owner/interventions");
                  setIconClick();
                }}
              />
            </div>
            <div className="mt-2">
              <Fiscalite
                onFiscaliteIconClick={() => {
                  router.push("/user/owner/fiscalite");
                  setIconClick();
                }}
              />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="font-semibold">Mes finances</h1>
          <div className="flex flex-wrap">
            <div className="mr-2">
              <Virement
                onVirementIconClick={() => {
                  router.push("/user/owner/finances/received-transfers");
                  setIconClick();
                }}
              />
            </div>
            <div className="mr-2">
              <Prelevement
                onPrelevementIconClick={() => {
                  router.push("/user/owner/finances/levies");
                  setIconClick();
                }}
              />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="font-semibold">Mes avantages</h1>
          <div className="flex flex-wrap">
            <div className="mr-2">
              <Parrainage
                onParrainageIconClick={() => {
                  router.push("/user/owner/parrainage");
                  setIconClick();
                }}
              />
            </div>
            <div className="mr-2">
              <Partenaires
                onPartenairesIconClick={() => {
                  router.push("/user/owner/partners");
                  setIconClick();
                }}
              />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="font-semibold">Mes outils</h1>
          <div className="flex flex-wrap">
            <div className="mr-2">
              <Support
                onSupportIconClick={() => {
                  // router.push("");
                  setIconClick();
                }}
              />
            </div>
            <div className="mr-2">
              <Ressources
                onRessourcesIconClick={() => {
                  // router.push("");
                  setIconClick();
                }}
              />
            </div>
            <div className="mr-2">
              <EstimateurDeLoyer
                onEstimateurDeLoyerIconClick={() => {
                  // router.push("");
                  setIconClick();
                }}
              />
            </div>
            <div className="mt-2 mr-2">
              <RegulariserLesCharges
                onRegulariserLesChargesIconClick={() => {
                  // router.push("");
                  setIconClick();
                }}
              />
            </div>
            <div className="mt-2">
              <RendementLocatif
                onRendementLocatifIconClick={() => {
                  // router.push("");
                  setIconClick();
                }}
              />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="font-semibold">Mes préférences</h1>
          <div className="flex flex-wrap">
            <div className="mr-2">
              <RIBEtOffre
                onRIBEtOffreIconClick={() => {
                  router.push("/user/owner/edit/payment-details");
                  setIconClick();
                }}
              />
            </div>
            <div className="mr-2">
              <NotificationsSettings
                onNotificationsSettingsIconClick={() => {
                  router.push("/user/owner/edit/notifications");
                  setIconClick();
                }}
              />
            </div>
            <div className="mr-2">
              <Compte
                onCompteIconClick={() => {
                  router.push("/user/owner/edit/account");
                  setIconClick();
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function CommercialExpert({ userPublishedPropertiesIds }) {
  const [copySuccess, setCopySuccess] = useState("");

  const handleCopyClick = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopySuccess("Copied!");
    } catch (err) {
      setCopySuccess("Failed to copy!");
    }
  };

  const userHasPublishedProperties = userPublishedPropertiesIds.length > 0;
  // const userHasPublishedProperties = false;

  return (
    <div
      className={classNames(
        "flex items-center space-x-5 px-7 py-3 text-sm leading-6 ",
        userHasPublishedProperties ? "border-t border-l border-grayDK" : "border-l-4 border-t border-greenDK"
      )}
    >
      <img
        className="h-14 w-14 rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />
      <div className="space-y-2">
        <div className="">
          {userHasPublishedProperties ? null : <h3 className="text-xl leading-tight">William Luthi</h3>}
          <p className="text-lg leading-tight">Expert commercial</p>
          {userHasPublishedProperties ? null : <p className="text-lg leading-tight">+33 6 26 34 60 92</p>}
        </div>
        <p className="text-grayDK text-sm">Vous accompagne lorsque vous nous confiez un logement</p>
        {userHasPublishedProperties ? null : (
          <div className="flex items-center justify-between text-greenDK font-semibold text-center">
            <button
              onClick={() => handleCopyClick("william@dreamkeys.com")}
              className="px-3 py-1 border-2 border-greenDK rounded-full"
            >
              {copySuccess ? "Copié!" : "Copier l'email"}
            </button>
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 border-2 border-greenDK rounded-full"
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
  const [copySuccess, setCopySuccess] = useState("");

  const handleCopyClick = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopySuccess("Copied!");
    } catch (err) {
      setCopySuccess("Failed to copy!");
    }
  };

  const userHasPublishedAndNoRentedProperties = userPublishedPropertiesIds.length > 0 && userRentedPropertiesIds.length === 0;

  return (
    <div
      className={classNames(
        "flex items-center space-x-5 px-7 py-3 text-sm leading-6 ",
        userHasPublishedAndNoRentedProperties ? "border-l-4 border-t border-greenDK" : "border-t border-l border-grayDK"
      )}
    >
      <img
        className="h-14 w-14 rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />
      <div className="space-y-2">
        <div className="">
          {userHasPublishedAndNoRentedProperties ? <h3 className="text-xl leading-tight">William Luthi</h3> : null}
          <p className="text-lg leading-tight">Expert en location</p>
          {userHasPublishedAndNoRentedProperties ? <p className="text-lg leading-tight">+33 6 26 34 60 92</p> : null}
        </div>
        <p className="text-grayDK text-sm">S'occupe de trouver vos futurs locataires</p>
        {userHasPublishedAndNoRentedProperties ? (
          <div className="flex items-center justify-between text-greenDK font-semibold text-center">
            <button
              onClick={() => handleCopyClick("william@dreamkeys.com")}
              className="px-3 py-1 border-2 border-greenDK rounded-full"
            >
              {copySuccess ? "Copié!" : "Copier l'email"}
            </button>
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 border-2 border-greenDK rounded-full"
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
  const [copySuccess, setCopySuccess] = useState("");

  const handleCopyClick = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopySuccess("Copied!");
    } catch (err) {
      setCopySuccess("Failed to copy!");
    }
  };

  const userHasRentedProperties = userRentedPropertiesIds.length > 0;

  return (
    <div
      className={classNames(
        "flex items-center space-x-5 px-7 py-3 text-sm leading-6 ",
        userHasRentedProperties ? "border-l-4 border-t border-greenDK" : "border-t border-l border-grayDK"
      )}
    >
      <img
        className="h-14 w-14 rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />
      <div className="space-y-2">
        <div className="">
          {userHasRentedProperties ? <h3 className="text-xl leading-tight">William Luthi</h3> : null}
          <p className="text-lg leading-tight">Gestionnaire</p>
          {userHasRentedProperties ? <p className="text-lg leading-tight">+33 6 26 34 60 92</p> : null}
        </div>
        <p className="text-grayDK text-sm">Attribué après la mise en location, pour gérer votre bien au quotidien</p>
        {userHasRentedProperties ? (
          <div className="flex items-center justify-between text-greenDK font-semibold text-center">
            <button
              onClick={() => handleCopyClick("william@dreamkeys.com")}
              className="px-3 py-1 border-2 border-greenDK rounded-full"
            >
              {copySuccess ? "Copié!" : "Copier l'email"}
            </button>
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 border-2 border-greenDK rounded-full"
            >
              Prendre RDV
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
