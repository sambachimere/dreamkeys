"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Disclosure } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

import { AuthModal } from "@/components/UI/Modal/auth-modal";
import { Input } from "@/components/UI/input";
import { Button } from "@/components/UI/button";
import { AvatarImage, AvatarFallback, Avatar } from "@/components/UI/avatar";
import { AvatarMenu } from "@/components/avatar-menu";
import { useToast } from "@/components/UI/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/UI/popover";

import Logo from "@/public/logo.png";
import MagnifyingGlassDark from "@/public/icons/magnifying-glass-dark.png";
import { MenuIcon } from "./svgs";

import { getPropertyByReference } from "@/services/client/properties-service";

const navigation = [
  { name: "Vous êtes propriétaire ?", href: "#", current: false },
  { name: "Nous contacter", href: "#", current: false },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Navbar({ fullWidth = false, userProfile }) {
  const router = useRouter();
  const { toast } = useToast();

  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = async (e) => {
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
  };

  return (
    <>
      <Disclosure as="nav" className="bg-white drop-shadow-sm fixed z-50 w-full">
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
                <div className="absolute inset-y-0 right-0 flex items-center sm:static sm:inset-auto sm:ml-6 pr-0">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <Image
                        src={MagnifyingGlassDark}
                        alt="Magnifying glass icon"
                        className="w-5 h-5 absolute z-50 top-1/2 -translate-y-1/2 right-4"
                      />
                      <form onSubmit={handleSearchSubmit}>
                        <Input
                          placeholder="Reference"
                          className="hidden md:block rounded-full border-[2px] border-[#172D45] focus-visible:ring-offset-0 focus-visible:ring-pinkDK/20 focus:border-pinkDK"
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </form>
                    </div>
                    <Button
                      className={classNames(
                        "hidden sm:block bg-pinkDK text-white font-semibold hover:bg-pinkDK hover:text-white rounded-full px-4 py-2 text-sm whitespace-nowrap"
                      )}
                      onClick={() => router.push("/gestion-locative")}
                    >
                      Proposer mon logement
                    </Button>

                    <Popover>
                      <PopoverTrigger asChild>
                        <div className="flex items-center justify-between bg-white p-1 rounded-full cursor-pointer gap-2 border-[2px] border-darkBlueDK hover:shadow-md">
                          <MenuIcon className="text-darkBlueDk w-4 h-4 mx-2" />
                          <Avatar className="w-8 h-8">
                            <AvatarImage alt="User avatar" src="" />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                        </div>
                      </PopoverTrigger>
                      <PopoverContent
                        // className="rounded-md shadow-lg ring-1 ring-black ring-opacity-5 p-0 bg-white border-0"
                        className="rounded-md shadow-lg p-0 bg-white"
                        align="end"
                      >
                        <div className="py-1">
                          <Button
                            className="rounded-none bg-white justify-start px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 text-start w-full border-0"
                            onClick={() => setShowModalSignInAcces(true)}
                          >
                            Connexion
                          </Button>
                          <Link
                            className="sm:hidden block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                            href="#"
                            role="menuitem"
                          >
                            Confier mon logement à DreamKeys
                          </Link>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>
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
      {showModalSignInAccess && <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} />}
    </>
  );
}
