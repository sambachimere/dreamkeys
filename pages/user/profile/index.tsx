import type { NextPage } from "next";
import { SVGTenant } from "@/public/SVGIcons";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

import { AuthGuard } from "@/layouts/AuthGuard";

const UserProfilePage: NextPage = () => {
  return (
    <AuthGuard>
      <div className="m-5 space-y-10">
        <h1 className="text-5xl font-semibold">Bonjour Joël !</h1>

        <div className="border-l-8 border-orange-600 rounded-md shadow-shadowDK mb-8 p-4">
          <h2 className="text-md">
            Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
            <Link href="/flats" className="text-orangeDK underline hover:no-underline">
              cliquez-ici !
            </Link>
          </h2>
        </div>

        <div>
          <div className="flex items-center space-x-2 mb-5">
            <div className="w-10">
              <SVGTenant />
            </div>
            <h3 className="text-2xl font-semibold">Votre dossier locatif</h3>
          </div>

          <div className="flex items-start space-x-7">
            <div className="w-1/4 flex flex-col p-7 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-5 text-lg">
              <div className="flex flex-col">
                <h3 className="text-grayDK">Composition de la location</h3>
                <p>Locataire seul.e</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-grayDK"> Emménagement souhaité</h3>
                <p>28/03/23</p>
              </div>
              <div className="flex flex-col">
                <h3 className="text-grayDK">Durée souhaitée</h3>
                <p>Moins de 6 mois</p>
              </div>
              <Link href="/user/tenant/applicants" className="flex items-center space-x-2 text-greenDK">
                <ChevronRightIcon className="h-6 w-6" aria-hidden="true" />
                <p className="underline hover:no-underline">Voir plus d'informations</p>
              </Link>
            </div>

            <div className="w-full shadow-[0_10px_20px_#0066511a]">
              <div className="w-full flex items-center bg-grayDK/10 border-b border-grayDK font-semibold p-4 text-sm">
                <p className="w-full">Type</p>
                <p className="w-full">Nom</p>
                <p className="w-full">Situation pro.</p>
                <p className="w-full"></p>
                <p className="w-full"></p>
              </div>

              <div className="w-full flex items-center p-4 text-sm border-b">
                <p className="w-full">Locataire</p>
                <p className="w-full">Samba Diaw</p>
                <p className="w-full">Indépendant</p>
                <div className="w-full flex items-center justify-items-start space-x-3 text-orangeDK">
                  <p className="text-lg font-semibold">!</p>
                  <p>6 documents à compléter</p>
                </div>
                <div className="w-full">
                  <button className="bg-orangeDK px-4 py-2 rounded-full text-white">Compléter</button>
                </div>
              </div>
              <div className="w-full flex items-center p-4 text-sm border-b">
                <p className="w-full">Locataire</p>
                <p className="w-full">Samba Diaw</p>
                <p className="w-full">Indépendant</p>
                <div className="w-full flex items-center space-x-3 text-orangeDK">
                  <p className="text-lg font-semibold">!</p>
                  <p>6 documents à compléter</p>
                </div>
                <div className="w-full">
                  <button className="bg-orangeDK px-4 py-2 rounded-full text-white">Compléter</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
};

export default UserProfilePage;
