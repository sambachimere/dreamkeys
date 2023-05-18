import type { NextPage } from "next";
import { SVGTenant } from "@/public/SVGIcons";
import Link from "next/link";
import { ChevronDownIcon, ChevronRightIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

import { AuthGuard } from "@/layouts/AuthGuard";
import { useState } from "react";

const UserEditProfilePage: NextPage = () => {
  const [openDeleteAccordion, setOpenDeleteAccordion] = useState(false);

  return (
    <AuthGuard>
      <div className="m-5 space-y-10">
        <h1 className="text-5xl font-semibold">Mon compte</h1>

        <div>
          <div className="p-5 shadow-shadowDK rounded-[8px]">
            <p className="text-greenDK text-xl">Changer mes informations</p>
          </div>
          <div className="flex justify-end">
            <button onClick={() => {}} className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
              Enregistrer les modifications
            </button>
          </div>
        </div>

        <div
          className="border-l-8 border-orange-600 rounded-md shadow-shadowDK cursor-pointer"
          onClick={() => setOpenDeleteAccordion(!openDeleteAccordion)}
        >
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-medium text-orangeDK">Supprimer mon compte</h2>
            <div className="border border-orangeDK p-2 rounded-full">
              {openDeleteAccordion ? (
                <ChevronUpIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ChevronDownIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
          </div>

          {openDeleteAccordion ? (
            <div
              className="p-5"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <p>
                Vous n'êtes pas satisfait des services de Flatlooker ? Vous pouvez à tout moment supprimer votre compte.
                Attention, cette action est irréversible.
              </p>

              <button onClick={() => {}} className="px-4 py-2 bg-orangeDK text-white rounded-full mt-5">
                Supprimer mon compte
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </AuthGuard>
  );
};

export default UserEditProfilePage;
