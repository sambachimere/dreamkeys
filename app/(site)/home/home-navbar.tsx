"use client";

// TODO: to delete if not needed. Samba.

import { useState } from "react";
import { Disclosure } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

import { AuthModal } from "@/components/UI/Modal/auth-modal";
import { Input } from "@/components/UI/input";
import { Button } from "@/components/UI/button";
import { AvatarMenu } from "@/components/avatar-menu";
import Logo from "@/public/logo.png";
import MagnifyingGlassDark from "@/public/icons/magnifying-glass-dark.png";

const navigation = [
  { name: "Vous êtes propriétaire ?", href: "#", current: false },
  { name: "Nous contacter", href: "#", current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function HomeNavbar({ fullWidth = false, userProfile }) {
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [openContactModal, setOpenContactModal] = useState(false);

  return (
    <>
      <Disclosure as="nav" className="bg-white drop-shadow-sm">
        {({ open }) => (
          <>
            <div className={`mx-auto px-2 ${fullWidth ? "w-full px-10 sm:px-5" : "max-w-7xl sm:px-5 2xl:px-0"}`}>
              <div className="relative flex h-16 items-center justify-between">
                {/* <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                <Disclosure.Button className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-greenDK hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Open main menu</span>
                  {open ? (
                    <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button>
              </div> */}
                <div className="flex flex-1 items-stretch justify-start">
                  <div className="flex flex-shrink-0 items-center">
                    <Link href="/" className="flex h-8 shrink-0 items-center">
                      <Image src={Logo} alt="Logo DreamKeys" className="w-52" />
                    </Link>
                  </div>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center pr-0 sm:static sm:inset-auto sm:ml-6">
                  <div className="flex items-center space-x-4">
                    {/* <a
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
                  </button> */}
                    <div className="relative">
                      <Image
                        src={MagnifyingGlassDark}
                        alt="Magnifying glass icon"
                        className="absolute right-4 top-1/2 z-50 h-5 w-5 -translate-y-1/2"
                      />
                      <Input
                        placeholder="Reference"
                        className="focus:border-pinkDK focus-visible:ring-pinkDK/20 hidden rounded-full border-[2px] border-[#172D45] focus-visible:ring-offset-0 md:block"
                      />
                    </div>
                    <Button
                      className={classNames(
                        "bg-pinkDK hover:bg-pinkDK hidden whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-white hover:text-white sm:block",
                      )}
                    >
                      Proposer mon logement
                    </Button>

                    <AvatarMenu onConnexionClick={() => setShowModalSignInAcces(true)} />
                    {/* {userProfile ? (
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
                  )} */}
                  </div>
                </div>
              </div>
            </div>

            <Disclosure.Panel className="sm:hidden">
              <div className="space-y-1 border-t px-2 pb-3 pt-2">
                {navigation.map((item) => (
                  <Disclosure.Button
                    key={item.name}
                    as="a"
                    href={item.href}
                    className={classNames(
                      item.current ? "bg-greenDK text-white" : "hover:bg-greenDK hover:text-white",
                      "block rounded-md px-3 py-2 text-base font-medium",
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
      {showModalSignInAccess && <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} />}
    </>
  );
}
