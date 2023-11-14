"use client";

import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { SVGLogement } from "@/public/svg-icons";

export function AdminHomePage({ session }) {
  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-4xl sm:text-5xl font-semibold">Bonjour </h1>

        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold">Notifications</h3>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pb-5">
            <div className="p-5 border-l-[5px] border-greenDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2">
              <div className="flex items-center space-x-3">
                <p className="text-greenDK text-4xl">0</p>
                <p>nouvelle notifications</p>
              </div>
              <div className="flex items-center space-x-2 text-greenDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-greenDK" aria-hidden="true" />
                <p>Anciennes notifications</p>
              </div>
            </div>
            <div className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2">
              <div className="flex items-center space-x-3">
                <p className="text-orangeDK text-4xl">1</p>
                <p>transfert en cours</p>
              </div>
              <div className="flex items-center space-x-2 text-orangeDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Compléter les informations</p>
              </div>
            </div>
          </div>
          <Link
            href="/admin/dashboard/notifications"
            className="w-fit border-2 font-semibold border-greenDK text-greenDK rounded-full px-4 py-2 hover:bg-greenDK hover:text-white transition"
          >
            Voir toutes les notifications
          </Link>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Liens rapides</h3>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/dashboard/properties"
              className="p-5 rounded-[8px] shadow-shadowDK flex flex-row items-center gap-5 justify-between cursor-pointer border border-greenDK"
            >
              <div>
                <p className="flex flex-col leading-tight text-xl">Logements</p>
              </div>
            </Link>
            <Link
              href="/admin/dashboard/rental-files"
              className="p-5 rounded-[8px] shadow-shadowDK flex flex-row items-center gap-5 justify-between cursor-pointer border border-greenDK"
            >
              <div>
                <p className="flex flex-col leading-tight text-xl">Dossiers locatifs</p>
              </div>
            </Link>
            <Link
              href="/admin/dashboard/applications"
              className="p-5 rounded-[8px] shadow-shadowDK flex flex-row items-center gap-5 justify-between cursor-pointer border border-greenDK"
            >
              <div>
                <p className="flex flex-col leading-tight text-xl">Candidatures</p>
              </div>
            </Link>
            <Link
              href="/admin/dashboard/interventions"
              className="p-5 rounded-[8px] shadow-shadowDK flex flex-row items-center gap-5 justify-between cursor-pointer border border-greenDK"
            >
              <div>
                <p className="flex flex-col leading-tight text-xl">Interventions</p>
              </div>
            </Link>
            {/* <Virement onVirementIconClick={() => router.push("/user/owner/finances")} />
            <Incident onIncidentIconClick={() => router.push("/user/owner/interventions")} />
            <Parrainage onParrainageIconClick={() => router.push("/user/owner/parrainage")} />
            <Compte onCompteIconClick={() => router.push("/user/owner/edit")} /> */}
          </div>
        </div>
      </div>
    </>
  );
}
