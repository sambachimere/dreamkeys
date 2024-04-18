"use client";

import { useState } from "react";
import { SVGFicheLocative, SVGDossierLocatif, SVGBail, SVGProprietaire } from "@/components/ui/custom/svgs/svg-icons";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

export const TenantApplicationSteps = () => {
  const [openApplicationSteps, setOpenApplicationSteps] = useState(false);
  return (
    <div
      className="cursor-pointer rounded-md border-l-8 border-pinkDK shadow-shadowDK"
      onClick={() => setOpenApplicationSteps(!openApplicationSteps)}
    >
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="font-medium text-black md:text-lg">Les étapes de votre candidature chez DreamKeys</h2>
        {openApplicationSteps ? (
          <ChevronUpIcon className="h-8 w-8 text-pinkDK" aria-hidden="true" />
        ) : (
          <ChevronDownIcon className="h-8 w-8 text-pinkDK" aria-hidden="true" />
        )}
      </div>

      {openApplicationSteps ? (
        <div
          className="grid sm:grid-cols-2 md:grid-cols-4"
          // onClick={(e) => {
          //   e.stopPropagation();
          // }}
        >
          <div className="flex flex-col items-center justify-center space-y-2 border-b border-r p-5 text-center">
            <div className="rounded-full border border-pinkDK p-1 md:p-2">
              <p className="h-6 w-6 text-pinkDK">1</p>
            </div>
            <p className="text-md font-semibold text-black">Envoi de votre fiche locative</p>
            <p className="pb-4 text-sm">
              Nous traitons dabord la fiche remplie à votre inscription, pour vous permettre de postuler rapidement aux
              logements.
            </p>
            <div className="w-6 md:w-8">
              <SVGFicheLocative />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-2 border-b border-r p-5 text-center">
            <div className="rounded-full border border-pinkDK p-1 md:p-2">
              <p className="h-6 w-6 text-pinkDK">2</p>
            </div>
            <p className="text-md font-semibold text-black">Envoi de votre dossier locatif</p>
            <p className="pb-4 text-sm">
              Une fois votre fiche validée, vous complétez un dossier avec vos justificatifs, qui sera automatiquement
              envoyé.
            </p>
            <div className="w-8 md:w-10">
              <SVGDossierLocatif />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-2 border-b border-r p-5 text-center">
            <div className="rounded-full border border-pinkDK p-1 md:p-2">
              <p className="h-6 w-6 text-pinkDK">3</p>
            </div>
            <p className="text-md font-semibold text-black">Signature du bail</p>
            <p className="pb-4 text-sm">
              La signature anticipée du bail rend votre candidature prioritaire, et permet de présenter votre dossier
              complet au propriétaire.
            </p>
            <div className="w-10 md:w-12">
              <SVGBail />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-2 border-r p-5 text-center">
            <div className="rounded-full border border-pinkDK p-1 md:p-2">
              <p className="h-6 w-6 text-pinkDK">4</p>
            </div>
            <p className="text-md font-semibold text-black">Validation du propriétaire</p>
            <p className="pb-4 text-sm">
              Après accord du propriétaire, DreamKeys contresigne votre bail, et vous accompagne dans votre emménagement
              !
            </p>
            <div className="w-10 md:w-12">
              <SVGProprietaire />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
