import Link from "next/link";
import type { NextPage } from "next";
import { useSession } from "@supabase/auth-helpers-react";
import { useState, useEffect } from "react";

import { AuthGuard } from "@/layouts/AuthGuard";
import { TenantApplicationSteps } from "@/components/UI/TenantApplicationSteps";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { DossierLocatifCard } from "@/components/UI/DossierLocatifCard";
import { getTenantFilesByUserId, TenantFiles } from "@/services/TenantFilesService";

const UserTenantApplicantsPage: NextPage = () => {
  const session = useSession();
  const [tenantFiles, setTenantFiles] = useState<TenantFiles["Row"][]>([]);

  useEffect(() => {
    if (!session?.user?.id) {
      console.log("No active session");
      return;
    }

    getTenantFiles();
  }, [session]);

  async function getTenantFiles() {
    const tenantFiles = await getTenantFilesByUserId({
      userId: session?.user.id,
    });

    console.log("tenantFiles", tenantFiles);
    setTenantFiles(tenantFiles ?? []);
  }

  return (
    <AuthGuard>
      <div className="m-5 space-y-10">
        <h1 className="text-5xl font-semibold">Dossier locatif</h1>

        <TenantApplicationSteps />

        <div className="border-l-8 border-orangeDK rounded-md shadow-shadowDK mb-8 p-4">
          <h2 className="text-lg font-medium text-orangeDK mb-2">Veuillez compléter votre dossier locatif</h2>
          <p>Il vous reste à compléter les documents des personnes suivantes :</p>
          <ul className="text-orangeDK list-disc pl-10">
            <li>
              <Link href="/user/tenant/applicants/1">Joël Tan</Link>
            </li>
            <li>
              <Link href="/user/tenant/applicants/2">Joël Tan</Link>
            </li>
          </ul>
        </div>

        <div className="space-y-5">
          <h3 className="text-greenDK text-2xl">Mes informations générales</h3>
          <div className="shadow-shadowDK rounded-[8px] p-10 space-y-5">
            <div className="flex items-center justify-between w-1/2">
              <div className="space-y-5">
                <p className="text-grayDK">Composition de la location</p>
                <p className="text-grayDK">Emménagement souhaité</p>
                <p className="text-grayDK">Durée souhaitée</p>
              </div>
              <div className="space-y-5">
                <p className="">Locataire seul.e</p>
                <p className="">Dans moins d'une semaine</p>
                <p className="">Moins de 6 mois</p>
              </div>
            </div>
            <div>
              <Link href="/user/tenant/informations-generales" className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
                Modifier
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="text-greenDK text-2xl">Dossier locatif</h3>

          <div className="grid grid-cols-3 gap-10">
            <DossierLocatifCard name="Samba Diaw" type="Locataire" job="Indépendant" />
            <DossierLocatifCard name="Samba Diaw" type="Garant" job="Indépendant" />
            <Link
              href="/user/tenant/applicants/new-guarantor"
              className="rounded-[8px] border border-dashed w-full h-full flex items-center justify-center"
            >
              <div className="flex items-center space-x-1">
                <PlusCircleIcon className="text-grayDK h-10 w-10" aria-hidden="true" />
                <p className="text-grayDK">Ajouter un garant</p>
              </div>
            </Link>
          </div>

          <Link href="/user/tenant/applicants/new-tenant" className="flex items-center space-x-1">
            <PlusCircleIcon className="text-greenDK h-10 w-10" aria-hidden="true" />
            <p className="">Ajouter un locataire</p>
          </Link>
        </div>
      </div>
    </AuthGuard>
  );
};

export default UserTenantApplicantsPage;
