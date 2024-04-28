"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Disclosure } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

import { AuthModal } from "@/components/ui/custom/modals/auth-modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AvatarImage, AvatarFallback, Avatar } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MenuIcon } from "@/components/ui/custom/svgs/menu-icon";
import { AvatarComp } from "@/components/ui/custom/avatar-comp";

import Logo from "@/public/logos/logo.png";
import MagnifyingGlassDark from "@/public/icons/magnifying-glass-dark.png";

import { getPropertyByReference } from "@/services/client/properties-service";
import { StyledLink } from "@/components/ui/custom/styled-link";
import { createClient } from "@/lib/supabase/client";

const navigation = [
  { name: "Vous êtes propriétaire ?", href: "#", current: false },
  { name: "Nous contacter", href: "#", current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Navbar({ fullWidth = false, userProfile }) {
  const supabase = createClient();
  const router = useRouter();
  const { toast } = useToast();

  const [searchQuery, setSearchQuery] = useState("");

  async function handleSearchSubmit(e) {
    e.preventDefault();

    const referenceNumber = searchQuery.match(/\d+/)?.[0];
    // console.log("handleSearchSubmit -> referenceNumber", referenceNumber);

    const result = await getPropertyByReference(referenceNumber);

    if (result.length > 0) {
      router.push(`/appartements/${result[0].webpage_slug}`);
    } else {
      console.log("Property not found");
      toast({
        title: "Aucune propriété trouvée",
        variant: "pink",
      });
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.reload();
  }

  console.log("Navbar -> userProfile: ", userProfile);

  return (
    <>
      <Disclosure as="nav" className="fixed top-0 z-50 h-header w-full bg-white drop-shadow-sm">
        {({ open }) => (
          <>
            <div className={`mx-auto px-2 ${fullWidth ? "w-full px-10 sm:px-5" : "max-w-7xl px-5 2xl:px-0"}`}>
              <div className="relative flex h-16 items-center justify-between">
                <div className="flex flex-1 items-stretch justify-start">
                  <div className="flex flex-shrink-0 items-center">
                    <Link href="/" className="flex h-8 shrink-0 items-center">
                      <Image src={Logo} alt="Logo DreamKeys" className="w-52" />
                    </Link>
                  </div>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center pr-0 sm:static sm:inset-auto sm:ml-6">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Image
                        src={MagnifyingGlassDark}
                        alt="Magnifying glass icon"
                        className="absolute right-4 top-1/2 z-50 h-4 w-4 -translate-y-1/2"
                      />
                      <form onSubmit={handleSearchSubmit}>
                        <Input
                          placeholder="Reference"
                          className="hidden rounded-full border-[1px] border-borderGreyDK focus:border-pinkDK focus-visible:ring-pinkDK/20 focus-visible:ring-offset-0 md:block"
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </form>
                    </div>
                    {/* <Button
                      className={classNames(
                        'hidden whitespace-nowrap rounded-full bg-pinkDK px-4 py-2 text-sm font-semibold text-white hover:bg-pinkDK hover:text-white sm:block',
                      )}
                      onClick={() => router.push('/gestion-locative')}
                    >
                      Proposer mon logement
                    </Button> */}
                    <StyledLink
                      href="/gestion-locative"
                      className={classNames(
                        "hidden h-10 whitespace-nowrap rounded-full bg-pinkDK px-4 py-2 text-sm font-semibold text-white hover:bg-pinkDK hover:text-white sm:flex",
                      )}
                      name="Proposer mon logement"
                    />

                    <Popover>
                      <PopoverTrigger asChild>
                        <div className="flex cursor-pointer items-center justify-between gap-2 rounded-full border-[1px] border-borderGreyDK bg-white p-1 transition-all duration-75 hover:shadow-md">
                          <MenuIcon className="text-darkBlueDk mx-2 h-4 w-4" />
                          <AvatarComp
                            classnames="h-8 w-8 text-white text-xs"
                            avatarFallbackClassnames="bg-pinkDK"
                            initials={`${userProfile && userProfile?.first_name?.charAt(0) && userProfile?.last_name?.charAt(0) ? userProfile?.first_name?.charAt(0) + userProfile?.last_name?.charAt(0) : "U"}`}
                          />
                        </div>
                      </PopoverTrigger>
                      <PopoverContent
                        // className="rounded-md shadow-lg ring-1 ring-black ring-opacity-5 p-0 bg-white border-0"
                        className="rounded-md bg-white p-0 shadow-lg"
                        align="end"
                      >
                        <div className="py-1">
                          {userProfile ? (
                            <>
                              <Link
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 "
                                // TODO: there is more scenarios
                                href={`${userProfile?.last_active_dashboard === "owner" ? "/user/owner" : "/user/tenant"}`}
                                role="menuitem"
                              >
                                Voir mon profil
                              </Link>
                              <button
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                                role="menuitem"
                                onClick={handleLogout}
                              >
                                <p>Deconnexion</p>
                              </button>
                            </>
                          ) : (
                            <>
                              <Link
                                className="inline-block w-full justify-start rounded-none border-0 bg-white px-4 py-2 text-start text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                                href="/sign-in"
                              >
                                Connexion
                              </Link>
                              <Link
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 sm:hidden"
                                href="#"
                                role="menuitem"
                              >
                                Confier mon logement à DreamKeys
                              </Link>
                            </>
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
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
      {/* TODO: to delete if not needed. Samba */}
      {/* {showModalSignInAccess && <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} />} */}
    </>
  );
}
