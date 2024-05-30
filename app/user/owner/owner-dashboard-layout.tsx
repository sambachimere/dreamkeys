"use client";

import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BarChart2 } from "lucide-react";

import { Bars3Icon, AdjustmentsHorizontalIcon, XMarkIcon } from "@heroicons/react/24/outline";
import {
  HomeIcon,
  KeyIcon,
  UserIcon,
  CircleStackIcon,
  WrenchScrewdriverIcon,
  ChevronRightIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/solid";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

import { OwnerHeader } from "@/components/views/owner/owner-header";
import { Button } from "@/components/ui/button";
import {
  Dialog as ShadcnDialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Logement,
  Incident,
  Virement,
  Prelevement,
  Parrainage,
  Partenaires,
  Support,
  Ressources,
  RIBEtOffre,
  NotificationsSettings,
} from "@/components/ui/custom/liens-rapides";
import { SellPropertyModal } from "@/components/ui/custom/modals/sell-property-modal";
import { ContactModal } from "@/components/ui/custom/modals/contact-modal";

import { OwnerSlideOver } from "@/components/views/owner/owner-slide-over";
import { AvatarComp } from "@/components/ui/custom/avatar-comp";
import { StyledLink } from "@/components/ui/custom/styled-link";

import { UserTypes } from "@/types/database/user-types";

import { cn } from "@/lib/utils";

import { useProfilesStore } from "@/stores/profiles-store";
import {
  LayoutSlideOverTabs,
  LayoutSlideOverSections,
  useLayoutSlideOverStore,
} from "@/stores/layout-slide-over-store";

import { Profiles, updateUserProfileByUserId } from "@/services/client/profile-service";
import { createClient } from "@/lib/supabase/client";

import Logo from "@/public/logos/logo.png";
import GiftIcon from "@/public/icons/gift.webp";
import { User } from "@supabase/supabase-js";
import { Properties } from "@/services/client/properties-service";
import { GodsonsType } from "@/services/client/sponsorship-service";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export type OwnerDashboardLayoutProps = {
  user: User;
  profile: Profiles["Row"];
  userPublishedPropertiesIds: Properties["Row"][];
  userRentedPropertiesIds: Properties["Row"][];
  godsons: GodsonsType[];
  children: React.ReactNode;
};
export default function OwnerDashboardLayout({
  user,
  profile,
  userPublishedPropertiesIds,
  userRentedPropertiesIds,
  godsons,
  children,
}: OwnerDashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();
  const [fetchUserProfile] = useProfilesStore((state) => [state.fetchUserProfile]);

  const [userProfile, setUserProfile] = useState(profile);
  const [firstVisitDialog, setFirstVisitDialog] = useState(false);
  const { toggleTab } = useLayoutSlideOverStore();

  // console.log("OwnerDashboardLayout -> pathname: ", pathname);
  type NavigationItem = {
    name: string;
    href: string;
    icon: any;
    current: boolean;
  };

  const navigation: NavigationItem[] = [
    { name: "Accueil", href: "/user/owner", icon: HomeIcon, current: true },
    {
      name: "Mes logements",
      href: "/user/owner/properties",
      icon: KeyIcon,
      current: false,
    },
    {
      name: "Recherche locataire",
      href: "/user/owner/tenant-search",
      icon: UserIcon,
      current: false,
    },
    {
      name: "Mes finances",
      href: "/user/owner/finances",
      icon: CircleStackIcon,
      current: false,
    },
    {
      name: "Fiscalité",
      href: "/user/owner/fiscalite",
      icon: BarChart2,
      current: false,
    },
    {
      name: "Mes incidents",
      href: "/user/owner/interventions",
      icon: WrenchScrewdriverIcon,
      current: false,
    },
  ];

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Modals states
  const [openModal, setOpenModal] = useState(false);
  const [displaySellPropertyModal, setdisplaySellPropertyModal] = useState(false);
  const [displayCreatePropertyModal, setdisplayCreatePropertyModal] = useState(false);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    initialLoad();
  }, [user]);

  async function initialLoad() {
    await fetchUserProfile({ userId: user?.id });
  }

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
        ? {
            ...userProfile,
            last_onboarding_page: pathname,
            last_active_dashboard: "owner",
          }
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

  function isCurrentNav(item: NavigationItem) {
    if (item.name === "Accueil") {
      return item.href === pathname;
    } else {
      return pathname.includes(item.href);
    }
  }

  return (
    <>
      <OwnerHeader
        userProfile={userProfile}
        setSidebarOpen={() => setSidebarOpen(true)}
        openNotificationsTab={() => toggleTab(LayoutSlideOverTabs.NOTIFICATIONS)}
        openHelpTab={() => toggleTab(LayoutSlideOverTabs.HELP)}
        openProfileTab={() => toggleTab(LayoutSlideOverTabs.PROFILE)}
      />

      <OwnerSlideOver user={user} userProfile={userProfile} godsons={godsons} />

      <div>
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
                    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-[#F7F7F7] px-6 pb-4 pt-5">
                      <Link href="/" className="flex h-16 shrink-0 items-center">
                        <Image src={Logo} alt="Logo DreamKeys" className="w-52" />
                      </Link>
                      <nav className="flex flex-1 flex-col">
                        <ul role="list" className="flex flex-1 flex-col gap-y-7">
                          <li>
                            <ul role="list" className="-mx-2 space-y-1">
                              {navigation.map((item) => (
                                <li key={item.name}>
                                  <button
                                    onClick={() => {
                                      router.push(item.href);
                                      setSidebarOpen(false);
                                    }}
                                    className={cn(
                                      isCurrentNav(item) && "bg-white",
                                      "group flex w-full items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal text-blackDK hover:bg-white",
                                    )}
                                  >
                                    <item.icon
                                      className={cn("h-6 w-6 shrink-0", isCurrentNav(item) && "text-blackDK")}
                                      aria-hidden="true"
                                    />
                                    {item.name}
                                  </button>
                                </li>
                              ))}
                              <li className="border-t-[0.5px] border-blackDK">
                                <div
                                  onClick={() => {
                                    setMenuOpen(!menuOpen);
                                    setSidebarOpen(false);
                                  }}
                                  className="flex cursor-pointer items-center justify-between p-4 hover:bg-white"
                                >
                                  <div
                                    className={cn(
                                      "group flex w-full items-center gap-x-4 rounded-md text-sm font-semibold leading-normal text-blackDK",
                                    )}
                                  >
                                    <Bars3Icon
                                      className="h-6 w-6 shrink-0 text-blackDK group-hover:text-blackDK"
                                      aria-hidden="true"
                                    />
                                    Menu
                                  </div>
                                  <ChevronRightIcon
                                    className="h-4 w-4 shrink-0 text-[#C2C2C2] group-hover:text-[#C2C2C2]"
                                    aria-hidden="true"
                                  />
                                </div>
                              </li>
                              {/* TODO: delete if we don't want the owner to also have access to a tenant dashboard */}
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

                          <li className="mt-auto border-t-[0.5px] border-blackDK pt-4">
                            <div
                              onClick={() => {
                                // TODO
                                // router.push("/user/owner/edit/notifications");
                                router.push("/user/owner/edit/account");
                                setSidebarOpen(false);
                              }}
                              className={cn(
                                // TODO
                                // pathname === "/user/owner/edit/notifications" ? "bg-white" : "hover:bg-white",
                                pathname === "/user/owner/edit/account" ? "bg-white" : "hover:bg-white",
                                "group flex w-full items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal text-blackDK",
                              )}
                            >
                              <Cog6ToothIcon className="h-6 w-6 shrink-0 text-blackDK" aria-hidden="true" />
                              {/* Mes préférences */}
                              Mes informations
                            </div>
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
                      {navigation.map((item) => (
                        <li key={item.name}>
                          <Link
                            href={item.href}
                            className={cn(
                              isCurrentNav(item) && "bg-white font-semibold text-blackDK",
                              "group flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal text-blackDK hover:bg-white",
                            )}
                          >
                            <item.icon
                              className={cn("h-6 w-6 shrink-0", isCurrentNav(item) && "text-blackDK")}
                              aria-hidden="true"
                            />
                            {item.name}
                          </Link>
                        </li>
                      ))}
                      <li className="border-t-[0.5px] border-blackDK">
                        <div
                          className="flex cursor-pointer items-center justify-between p-4 hover:bg-white"
                          onClick={() => setMenuOpen(!menuOpen)}
                        >
                          <div className="group flex w-full items-center gap-x-4 rounded-md text-sm font-semibold leading-normal text-blackDK hover:bg-white hover:text-blackDK">
                            <Bars3Icon
                              className="h-6 w-6 shrink-0 text-blackDK group-hover:text-blackDK"
                              aria-hidden="true"
                            />
                            Menu
                          </div>
                          <ChevronRightIcon
                            className="h-4 w-4 shrink-0 text-[#C2C2C2] group-hover:text-[#C2C2C2]"
                            aria-hidden="true"
                          />
                        </div>
                      </li>
                    </ul>
                  </li>

                  <li className="mt-auto border-t border-gray-200 pt-4">
                    {/* TODO: "Mes préférences" should replace "Mes informations" */}
                    {/* <Link
                      href="/user/owner/edit/notifications/"
                      className={cn(
                        pathname === "/user/owner/edit/notifications" ? "bg-white text-blackDK" : "hover:bg-white",
                        "group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal text-blackDK",
                      )}
                    >
                      <Cog6ToothIcon className="h-6 w-6 shrink-0 text-blackDK" aria-hidden="true" />
                      Mes préférences
                    </Link> */}
                    <Link
                      href="/user/owner/edit/account/"
                      className={cn(
                        pathname === "/user/owner/edit/account" ? "bg-white text-blackDK" : "hover:bg-white",
                        "group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal text-blackDK",
                      )}
                    >
                      <Cog6ToothIcon className="h-6 w-6 shrink-0 text-blackDK" aria-hidden="true" />
                      Mes informations
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          <div className="lg:pl-60">
            <main className={` ${menuOpen ? "blur-sm" : ""}`}>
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
        <ShadcnDialog open={firstVisitDialog} onOpenChange={() => setFirstVisitDialog(false)}>
          <DialogContent className="flex flex-col items-center">
            <DialogHeader className="text-greenDK">
              <DialogTitle className="text-center text-xl">Bienvenue sur votre dashboard propriétaire</DialogTitle>
            </DialogHeader>
            <DialogFooter>
              <Button type="submit" onClick={() => setFirstVisitDialog(false)} className="rounded-full">
                Poursuivre
              </Button>
            </DialogFooter>
          </DialogContent>
        </ShadcnDialog>
      </div>
    </>
  );
}

const MenuItems = ({ setMenuOpen, setIconClick, router, userPublishedPropertiesIds, userRentedPropertiesIds }) => {
  const { toggleTab } = useLayoutSlideOverStore();
  return (
    <div onClick={setMenuOpen} className="fixed inset-0 h-full">
      <div
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="fixed bottom-0 z-50 h-full w-full overflow-auto bg-white pb-5 pt-20 text-blackDK shadow-[0_10px_20px_#0066511a] sm:w-[375px] lg:left-60"
      >
        <div className="mb-4 flex items-center justify-between border-b px-4 pb-4 md:mt-2 lg:hidden">
          <h3 className="text-xl font-semibold lg:text-2xl">Menu</h3>
          <XMarkIcon onClick={setMenuOpen} className="h-6 w-6 cursor-pointer" aria-hidden="true" />
        </div>
        <div className="mt-2 border-b px-4 pb-4">
          <DialogMyDedicatedContacts>
            <div>
              <CommercialExpert userPublishedPropertiesIds={userPublishedPropertiesIds} />
              <RentalExpert
                userPublishedPropertiesIds={userPublishedPropertiesIds}
                userRentedPropertiesIds={userRentedPropertiesIds}
              />
              <RentalManagementExpert userRentedPropertiesIds={userRentedPropertiesIds} />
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
                    router.push("/user/owner/properties");
                    setIconClick();
                  }}
                />
              </div>
              <div className="w-full">
                <Incident
                  onIncidentIconClick={() => {
                    router.push("/user/owner/interventions");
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
                    router.push("/user/owner/finances/received-transfers");
                    setIconClick();
                  }}
                />
              </div>
              <div className="w-full">
                <Prelevement
                  onPrelevementIconClick={() => {
                    router.push("/user/owner/finances/levies");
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
                    toggleTab(LayoutSlideOverTabs.PROFILE, LayoutSlideOverSections.SPONSORSHIP);
                    setIconClick();
                  }}
                />
              </div>
              <div className="w-full">
                <Partenaires
                  onPartenairesIconClick={() => {
                    router.push("/user/owner/partners");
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
            <h1 className="text-lg font-semibold lg:text-xl">Mes préférences</h1>
            <div className="flex gap-2">
              <div className="w-full">
                <RIBEtOffre
                  onRIBEtOffreIconClick={() => {
                    router.push("/user/owner/edit/payment-details");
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
            <p className="text-lg font-semibold lg:text-xl">Mes interlocuteurs dédiés</p>
          </div>
          <ChevronDownIcon className="h-6 w-6 shrink-0 text-blackDK" aria-hidden="true" />
        </div>
      </DialogTrigger>
      <DialogContent className="">{children}</DialogContent>
    </ShadcnDialog>
  );
}

function DialogGetMyGift() {
  const [showContactModal, setShowContactModal] = useState(false);

  return (
    <ShadcnDialog>
      <DialogTrigger asChild>
        <div className="flex cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK bg-[#FFF8FA] p-4">
          <Image src={GiftIcon} alt="Get My Gift Icon" className="w-10" />

          <div className="flex flex-col text-center text-sm font-medium leading-tight">
            <p>Récupérer mon cadeau</p>
            {/* <p className="text-xs font-light">Expire dans 6 jours</p> */}
          </div>
        </div>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogTitle className="text-center text-2xl underline">À venir!</DialogTitle>
        <StyledLink
          className="h-14 min-w-52 text-nowrap rounded-full bg-pinkDK text-sm font-bold text-white hover:bg-pinkDK hover:opacity-95 sm:min-w-fit sm:text-lg"
          href="mailto:contact@dreamkeys.com"
          name="Nous contacter"
        />
      </DialogContent>
      <ContactModal
        openContactModal={showContactModal}
        setOpenContactModal={() => setShowContactModal(!showContactModal)}
      />
    </ShadcnDialog>
  );
}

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
      className={cn(
        "flex items-center space-x-5 py-3 text-sm leading-6 ",
        userHasPublishedProperties ? "border-grayDK" : "border-l-4 border-t border-greenDK",
      )}
    >
      <img
        className="h-14 w-14 rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />
      <div className="space-y-2">
        <div className="text-blackDK">
          {userHasPublishedProperties ? null : <h3 className="text-xl leading-tight">William Luthi</h3>}
          <p className="text-lg leading-tight">Expert commercial</p>
          {userHasPublishedProperties ? null : <p className="text-lg leading-tight">+33 6 26 34 60 92</p>}
        </div>
        <p className="text-sm text-gray-700">Vous accompagne lorsque vous nous confiez un logement</p>
        {userHasPublishedProperties ? null : (
          <div className="flex items-center justify-between text-center font-semibold text-greenDK">
            <button
              onClick={() => handleCopyClick("william@dreamkeys.com")}
              className="rounded-full border-2 border-greenDK px-3 py-1"
            >
              {copySuccess ? "Copié!" : "Copier l'email"}
            </button>
            <a
              href="mailto:contact@dreamkeys.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-greenDK px-3 py-1"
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

  const userHasPublishedAndNoRentedProperties =
    userPublishedPropertiesIds.length > 0 && userRentedPropertiesIds.length === 0;

  return (
    <div
      className={cn(
        "flex items-center space-x-5 py-3 text-sm leading-6 ",
        userHasPublishedAndNoRentedProperties ? "border-2 border-pinkDK" : "border-t border-grayDK",
      )}
    >
      <img
        className="h-14 w-14 rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />
      <div className="space-y-2">
        <div className="text-blackDK">
          {userHasPublishedAndNoRentedProperties ? <h3 className="text-xl leading-tight">William Luthi</h3> : null}
          <p className="text-lg leading-tight">Expert en location</p>
          {userHasPublishedAndNoRentedProperties ? <p className="text-lg leading-tight">+33 6 26 34 60 92</p> : null}
        </div>
        <p className="text-sm text-gray-700">S'occupe de trouver vos futurs locataires</p>
        {userHasPublishedAndNoRentedProperties ? (
          <div className="flex items-center justify-between text-center font-semibold text-greenDK">
            <button
              onClick={() => handleCopyClick("william@dreamkeys.com")}
              className="rounded-full border-2 border-greenDK px-3 py-1"
            >
              {copySuccess ? "Copié!" : "Copier l'email"}
            </button>
            <a
              href="mailto:contact@dreamkeys.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-greenDK px-3 py-1"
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
      className={cn(
        "flex items-center gap-5 p-4 text-sm leading-6",
        userHasRentedProperties ? "border-2 border-pinkDK" : "border-t border-grayDK",
      )}
    >
      <img
        className="h-14 min-w-[56px] rounded-full bg-gray-50"
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
        alt=""
      />

      <div className="w-full space-y-2">
        <div className="text-blackDK">
          {userHasRentedProperties ? <h3 className="text-xl leading-tight">William Luthi</h3> : null}
          <p className="text-lg leading-tight">Gestionnaire</p>
          {userHasRentedProperties ? <p className="text-lg leading-tight">+33 6 26 34 60 92</p> : null}
        </div>
        <p className="text-sm text-gray-700">Attribué après la mise en location, pour gérer votre bien au quotidien</p>
        {userHasRentedProperties ? (
          <div className="flex items-center justify-between gap-4 text-center font-semibold text-greenDK">
            <button
              onClick={() => handleCopyClick("william@dreamkeys.com")}
              className="w-full rounded-full bg-pinkDK px-3 py-2 text-white"
            >
              {copySuccess ? "Copié!" : "Copier l'email"}
            </button>
            <a
              href="mailto:contact@dreamkeys.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-pinkDK px-3 py-2 text-white"
            >
              Prendre RDV
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
