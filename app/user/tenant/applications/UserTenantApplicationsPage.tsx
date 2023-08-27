"use client";

import Link from "next/link";

import { TenantApplicationSteps } from "@/components/UI/TenantApplicationSteps";

export function UserTenantApplicationsPage({}) {
  return (
    <>
      <div className="sm:m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Candidatures</h1>

        <TenantApplicationSteps />

        <div className="border-l-8 border-greenDK rounded-md shadow-shadowDK mb-8 p-4">
          <h2 className="text-md">
            Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
            <Link href="/flats" className="text-greenDK underline hover:no-underline">
              cliquez-ici !
            </Link>
          </h2>
        </div>
      </div>
    </>
  );
}
