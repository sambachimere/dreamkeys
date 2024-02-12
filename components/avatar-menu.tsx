"use client";

import { useState } from "react";
import Link from "next/link";

import { AvatarImage, AvatarFallback, Avatar } from "@/components/UI/avatar";
import { AuthModal } from "@/components/UI/Modal/auth-modal";
import { Input } from "./UI/input";
import { MenuIcon } from "./UI/svgs";

export function AvatarMenu({ onConnexionClick }) {
  const [showMenu, setShowMenu] = useState(false);
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);

  return (
    <div className="relative">
      <div
        className="flex cursor-pointer items-center justify-between gap-2 rounded-full border-[2px] border-darkBlueDK bg-white p-1 hover:shadow-md"
        onClick={() => {
          setShowMenu(!showMenu);
        }}
      >
        <MenuIcon className="text-darkBlueDk mx-2 h-4 w-4" />
        <Avatar className="h-8 w-8">
          <AvatarImage alt="User avatar" src="" />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
      {showMenu ? (
        <div className="absolute right-0 top-full mt-2 w-72 overflow-hidden rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition-all duration-500">
          <div aria-labelledby="options-menu" aria-orientation="vertical" className="py-1" role="menu">
            <button
              className="block w-full px-4 py-2 text-start text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
              // onClick={() => setShowModalSignInAcces(true)}
              onClick={onConnexionClick}
            >
              Connexion
            </button>
            <Link
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 sm:hidden"
              href="#"
              role="menuitem"
            >
              Confier mon logement à DreamKeys
            </Link>
            {/* <div className="mx-4 mb-2">
              <Input
                placeholder="Reference"
                type="search"
                className="md:hidden rounded-full border-[2px] border-[#172D45] focus-visible:ring-offset-0 focus-visible:ring-pinkDK/20 focus:border-pinkDK"
              />
            </div> */}
            {/* <Link className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900" href="#" role="menuitem">
            Settings
          </Link>
          <Link className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900" href="#" role="menuitem">
            Sign out
          </Link> */}
          </div>
        </div>
      ) : null}
      {/* {showModalSignInAccess && <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} />} */}
    </div>
  );
}
