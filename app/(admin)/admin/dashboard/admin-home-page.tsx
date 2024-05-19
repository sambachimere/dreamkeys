"use client";

import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

export function AdminHomePage() {
  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-4xl font-semibold sm:text-5xl">Bonjour </h1>

        {/* TODO ? */}
        {/* <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">Notifications</h3>

          <div className="flex flex-col gap-3 pb-5 sm:flex-row sm:items-center sm:gap-6">
            <div className="border-greenDK space-y-2 rounded-[8px] border-l-[5px] p-5 shadow-[0_10px_20px_#0066511a]">
              <div className="flex items-center space-x-3">
                <p className="text-greenDK text-4xl">0</p>
                <p>nouvelle notifications</p>
              </div>
              <div className="text-greenDK flex items-center space-x-2">
                <ChevronRightIcon className="text-greenDK h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Anciennes notifications</p>
              </div>
            </div>
            <div className="border-orangeDK space-y-2 rounded-[8px] border-l-[5px] p-5 shadow-[0_10px_20px_#0066511a]">
              <div className="flex items-center space-x-3">
                <p className="text-orangeDK text-4xl">1</p>
                <p>transfert en cours</p>
              </div>
              <div className="text-orangeDK flex items-center space-x-2">
                <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Compléter les informations</p>
              </div>
            </div>
          </div>
          <Link
            href="/admin/dashboard/notifications"
            className="border-greenDK text-greenDK hover:bg-greenDK w-fit rounded-full border-2 px-4 py-2 font-semibold transition hover:text-white"
          >
            Voir toutes les notifications
          </Link>
        </div> */}

        <div>
          <h3 className="mb-2 text-lg font-semibold">Liens rapides</h3>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/dashboard/properties"
              className="flex cursor-pointer flex-row items-center justify-between gap-5 rounded-[8px] border border-greenDK p-5 shadow-shadowDK"
            >
              <div>
                <p className="flex flex-col text-xl leading-tight">Logements</p>
              </div>
            </Link>
            <Link
              href="/admin/dashboard/rental-files"
              className="flex cursor-pointer flex-row items-center justify-between gap-5 rounded-[8px] border border-greenDK p-5 shadow-shadowDK"
            >
              <div>
                <p className="flex flex-col text-xl leading-tight">Dossiers locatifs</p>
              </div>
            </Link>
            <Link
              href="/admin/dashboard/applications"
              className="flex cursor-pointer flex-row items-center justify-between gap-5 rounded-[8px] border border-greenDK p-5 shadow-shadowDK"
            >
              <div>
                <p className="flex flex-col text-xl leading-tight">Candidatures</p>
              </div>
            </Link>
            <Link
              href="/admin/dashboard/interventions"
              className="flex cursor-pointer flex-row items-center justify-between gap-5 rounded-[8px] border border-greenDK p-5 shadow-shadowDK"
            >
              <div>
                <p className="flex flex-col text-xl leading-tight">Interventions</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
