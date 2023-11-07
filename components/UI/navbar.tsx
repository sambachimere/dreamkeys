import { Fragment, useState } from "react";
import { Disclosure, Menu, Transition } from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import Logo from "@/public/logo.png";
import { AuthModal } from "./Modal/auth-modal";
import { ContactModal } from "./Modal/contact-modal";
import { redirectSignedInUser } from "@/lib/utils";

const navigation = [
  { name: "Vous êtes propriétaire ?", href: "#", current: false },
  { name: "Nous contacter", href: "#", current: false },
  // { name: "Projects", href: "#", current: false },
  // { name: "Calendar", href: "#", current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Navbar({ fullWidth = false, userProfile }) {
  const router = useRouter();

  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [openContactModal, setOpenContactModal] = useState(false);

  return (
    <Disclosure as="nav" className="bg-white border-b">
      {({ open }) => (
        <>
          <div className={`mx-auto px-2 ${fullWidth ? "w-full px-10 sm:px-5" : "max-w-7xl sm:px-5 2xl:px-0"}`}>
            <div className="relative flex h-16 items-center justify-between">
              <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                {/* Mobile menu button*/}
                <Disclosure.Button className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-greenDK hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Open main menu</span>
                  {open ? (
                    <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button>
              </div>
              <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                <div className="flex flex-shrink-0 items-center">
                  {/* <img
                    className="h-8 w-auto"
                    src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=500"
                    alt="Your Company"
                  /> */}
                  <Link href="/" className="flex h-8 shrink-0 items-center">
                    <Image src={Logo} alt="Logo DreamKeys" className="w-32 sm:w-52" />
                  </Link>
                </div>
                {/* <div className="hidden sm:ml-6 sm:block">
                  <div className="flex space-x-4">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className={classNames(
                          item.current ? "bg-greenDK text-white" : "hover:bg-greenDK hover:text-white",
                          "rounded-md px-3 py-2 text-sm font-medium"
                        )}
                        aria-current={item.current ? "page" : undefined}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div> */}
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                <div className="flex space-x-4">
                  {/* {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className={classNames(
                        "hover:text-greenDK rounded-md px-3 py-2 text-sm font-medium hidden sm:ml-6 sm:block"
                      )}
                      aria-current={item.current ? "page" : undefined}
                    >
                      {item.name}
                    </a>
                  ))} */}
                  <a
                    href="#"
                    className={classNames("hover:text-greenDK rounded-md px-3 py-2 text-sm font-medium hidden sm:ml-6 sm:block")}
                  >
                    Vous êtes propriétaire ?
                  </a>
                  <button
                    onClick={() => setOpenContactModal(true)}
                    className={classNames("hover:text-greenDK rounded-md px-3 py-2 text-sm font-medium hidden sm:ml-6 sm:block")}
                  >
                    Nous contacter
                  </button>
                  {userProfile ? (
                    <button
                      onClick={() => redirectSignedInUser(userProfile, router)}
                      className={classNames(
                        "bg-greenDK text-white hover:bg-greenDK hover:text-white rounded-full px-3 py-2 text-sm font-medium"
                      )}
                      aria-current="page"
                    >
                      Mon compte
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowModalSignInAcces(true)}
                      className={classNames(
                        "bg-greenDK text-white hover:bg-greenDK hover:text-white rounded-full px-3 py-2 text-sm font-medium"
                      )}
                    >
                      Se connecter
                    </button>
                  )}
                </div>
                {/* <button
                  type="button"
                  className="relative rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
                >
                  <span className="absolute -inset-1.5" />
                  <span className="sr-only">View notifications</span>
                  <BellIcon className="h-6 w-6" aria-hidden="true" />
                </button> */}

                {/* Profile dropdown */}
                {/* <Menu as="div" className="relative ml-3">
                  <div>
                    <Menu.Button className="relative flex rounded-full bg-greenDK text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-greenDK">
                      <span className="absolute -inset-1.5" />
                      <span className="sr-only">Open user menu</span>
                      <img
                        className="h-8 w-8 rounded-full"
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        alt=""
                      />
                    </Menu.Button>
                  </div>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            href="#"
                            className={classNames(active ? "bg-greenDK text-white" : "", "block px-4 py-2 text-sm text-gray-700")}
                          >
                            Mon compte
                          </a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            href="#"
                            className={classNames(active ? "bg-gray-100" : "", "block px-4 py-2 text-sm text-gray-700")}
                          >
                            Settings
                          </a>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <a
                            href="#"
                            className={classNames(
                              active ? "bg-orangeDK text-white" : "",
                              "block px-4 py-2 text-sm text-gray-700"
                            )}
                          >
                            Déconnexion
                          </a>
                        )}
                      </Menu.Item>
                    </Menu.Items>
                  </Transition>
                </Menu> */}
              </div>
            </div>
            <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} noRedirection />
            <ContactModal
              openContactModal={openContactModal}
              setOpenContactModal={() => setOpenContactModal(!openContactModal)}
            />
          </div>

          <Disclosure.Panel className="sm:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2 border-t">
              {navigation.map((item) => (
                <Disclosure.Button
                  key={item.name}
                  as="a"
                  href={item.href}
                  className={classNames(
                    item.current ? "bg-greenDK text-white" : "hover:bg-greenDK hover:text-white",
                    "block rounded-md px-3 py-2 text-base font-medium"
                  )}
                  aria-current={item.current ? "page" : undefined}
                >
                  {item.name}
                </Disclosure.Button>
              ))}
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
