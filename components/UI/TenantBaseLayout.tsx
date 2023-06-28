import { Fragment, useState } from "react";
import { Dialog, Menu, Transition } from "@headlessui/react";
import {
  Bars3Icon,
  BellIcon,
  CalendarIcon,
  ChartPieIcon,
  Cog6ToothIcon,
  DocumentDuplicateIcon,
  FolderIcon,
  HomeIcon,
  UsersIcon,
  XMarkIcon,
  HomeModernIcon,
  BanknotesIcon,
} from "@heroicons/react/24/outline";
import { ChevronDownIcon, MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";

import useAuthStore from "@/stores/AuthStore";
import Logo from "@/public/logo.png";
import { SVGTenantHome, SVGTenantApplications, SVGTenantApplicants, SVGTenantPartners } from "@/public/SVGIcons";
import { supabase } from "@/utils/supabase";
import { LinkingPerkModal } from "./Modal/LinkingPerkModal";
import { QuestionModal } from "./Modal/QuestionModal";

const navigation = [
  { name: "Accueil", href: "/user/tenant", icon: SVGTenantHome, current: true },
  { name: "Candidatures", href: "/user/tenant/applications", icon: SVGTenantApplications, current: false },
  { name: "Dossier locatif", href: "/user/tenant/applicants", icon: SVGTenantApplicants, current: false },
  { name: "Nos partenaires", href: "/user/tenant/partners", icon: SVGTenantPartners, current: false },
];
const teams = [
  { id: 1, name: "Heroicons", href: "#", initial: "H", current: false },
  { id: 2, name: "Tailwind Labs", href: "#", initial: "T", current: false },
  { id: 3, name: "Workcation", href: "#", initial: "W", current: false },
];
const userNavigation = [
  { name: "Your profile", href: "#" },
  { name: "Sign out", href: "#" },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// export default function TenantBaseLayout({ children, handleOnLinkingPerkClick, handleOnQuestionClick }) {
export default function TenantBaseLayout({ children }) {
  const { user, dashboard, signIn, signOut, switchDashboard } = useAuthStore();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Modals states
  const [displayLinkingPerkModal, setDisplayLinkingPerkModal] = useState(false);
  const [displayQuestionModal, setDisplayQuestionModal] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  async function copyTextToClipboard(text) {
    if ("clipboard" in navigator) {
      return await navigator.clipboard.writeText(text);
    } else {
      return document.execCommand("copy", true, text);
    }
  }

  function handleOnDashboardSwitchClick() {
    switchDashboard("owner");
    router.push("/user/owner");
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
                            {navigation.map((item) => (
                              <li key={item.name}>
                                <div
                                  onClick={() => {
                                    router.push(item.href);
                                    setSidebarOpen(false);
                                  }}
                                  className={classNames(
                                    item.href === router.route
                                      ? "bg-gray-50 text-greenDK"
                                      : "hover:text-greenDK hover:bg-gray-50",
                                    "group flex items-center gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold"
                                  )}
                                >
                                  <item.icon
                                    className={classNames(
                                      item.href === router.route ? "text-greenDK" : "text-gray-400 group-hover:text-greenDK",
                                      "h-6 w-6 shrink-0"
                                    )}
                                    aria-hidden="true"
                                  />
                                  {item.name}
                                </div>
                              </li>
                            ))}
                            <li className="p-2">
                              <button
                                onClick={handleOnDashboardSwitchClick}
                                className="py-2 hover:text-greenDK transition px-5 border border-greenDK text-center text-greenDK text-sm leading-normal font-semibold"
                              >
                                Mon dashboard propriétaire
                              </button>
                            </li>
                          </ul>
                        </li>

                        <li className="mt-auto border-t border-gray-200 pt-4">
                          <div
                            onClick={() => {
                              router.push("/user/tenant/edit");
                              setSidebarOpen(false);
                            }}
                            className={`${
                              router.route === "/user/tenant/edit" ? "bg-gray-50 text-greenDK" : ""
                            } group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK border-top`}
                          >
                            <Cog6ToothIcon
                              className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
                              aria-hidden="true"
                            />
                            Mon compte
                          </div>
                          <button
                            onClick={() => supabase.auth.signOut()}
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
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
          {/* Sidebar component, swap this element with another sidebar if you like */}
          <div className="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-white pt-2 px-6 pb-4">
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
                          className={classNames(
                            item.href === router.route ? "bg-gray-50 text-greenDK" : "hover:text-greenDK hover:bg-gray-50",
                            "group flex gap-x-4 rounded-md p-4 text-sm leading-normal font-semibold items-center"
                          )}
                        >
                          <item.icon
                            className={classNames(
                              item.href === router.route ? "text-greenDK" : "text-gray-400 group-hover:text-greenDK",
                              "h-6 w-6 shrink-0"
                            )}
                            aria-hidden="true"
                          />
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>

                <li className="mt-auto border-t border-gray-200 pt-4">
                  <Link
                    href="/user/tenant/edit"
                    className={`${
                      router.route === "/user/tenant/edit" ? "bg-gray-50 text-greenDK" : ""
                    } group -mx-2 flex items-center gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK border-top`}
                  >
                    <Cog6ToothIcon className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK" aria-hidden="true" />
                    Mon compte
                  </Link>
                  <button
                    onClick={() => supabase.auth.signOut()}
                    className="group -mx-2 flex gap-x-4 rounded-md p-4 text-sm font-semibold leading-normal hover:bg-gray-50 hover:text-greenDK"
                  >
                    Se déconnecter
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="lg:pl-72">
          <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
            <button type="button" className="-m-2.5 p-2.5 text-gray-700 lg:hidden" onClick={() => setSidebarOpen(true)}>
              <span className="sr-only">Open sidebar</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>

            {/* Profile dropdown */}
            {/* <Menu as="div" className="relative">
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
                    <div className="flex items-center space-x-5 px-7 py-3 text-sm leading-6 border-l-4 border-t border-greenDK">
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
                    </div>
                  </Menu.Item>
                  <Menu.Item>
                    <div className="flex items-center space-x-5 px-7 py-3 text-sm leading-6 border-t border-l border-grayDK">
                      <img
                        className="h-14 w-14 rounded-full bg-gray-50"
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        alt=""
                      />
                      <div className="space-y-2">
                        <p className="text-lg leading-tight">Expert(e) en location</p>
                        <p className="text-grayDK text-sm">S'occupe de trouver vos futurs locataires</p>
                      </div>
                    </div>
                  </Menu.Item>
                  <Menu.Item>
                    <div className="flex items-center space-x-5 px-7 py-3 text-sm leading-6 border-t border-l border-grayDK">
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
                    </div>
                  </Menu.Item>
                  {/* {userNavigation.map((item) => (
                    <Menu.Item key={item.name}>
                      {({ active }) => (
                        <a
                          href={item.href}
                          className={classNames(active ? "bg-gray-50" : "", "block px-3 py-1 text-sm leading-6 text-gray-900")}
                        >
                          {item.name}
                        </a>
                      )}
                    </Menu.Item>
                  ))} */}
            {/* </Menu.Items>
              </Transition>
            </Menu>  */}

            <div className="flex flex-1"></div>
            {/* Separator */}
            {/* <div className="h-6 w-px bg-gray-200 lg:hidden" aria-hidden="true" /> */}

            {/* <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
              <div className="flex items-center gap-x-4 lg:gap-x-6">
                <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

                <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500">
                  <span className="sr-only">Voir les notifications</span>
                  <BellIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
            </div> */}

            <button onClick={handleOnDashboardSwitchClick} className="hidden sm:block py-2 hover:text-greenDK transition">
              Mon dashboard propriétaire
            </button>
            <button onClick={handleOnLinkingPerkClick} className="hidden sm:block py-2 hover:text-greenDK transition">
              Économisez 150€ sur votre loyer
            </button>
            <button
              onClick={handleOnQuestionClick}
              className="border-2 font-semibold border-greenDK text-greenDK rounded-full px-4 py-2 hover:bg-greenDK hover:text-white transition"
            >
              Une question ?
            </button>
          </div>

          <main className={`py-4 ${menuOpen ? "blur-sm" : ""}`}>
            <div className="px-4 sm:px-6 lg:px-8">{children}</div>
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
    </>
  );
}
