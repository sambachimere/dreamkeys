"use client";

import { useState } from "react";
import { SVGFicheLocative, SVGDossierLocatif, SVGBail, SVGProprietaire } from "@/public/svg-icons";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

export const TenantApplicationSteps = () => {
  const [openApplicationSteps, setOpenApplicationSteps] = useState(false);
  return (
    <div
      className="border-l-8 border-orange-600 rounded-md shadow-shadowDK cursor-pointer"
      onClick={() => setOpenApplicationSteps(!openApplicationSteps)}
    >
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="text-md sm:text-lg font-medium text-orangeDK">Les étapes de votre candidature chez DreamKeys</h2>
        <div className="border border-orangeDK p-2 rounded-full">
          {openApplicationSteps ? (
            <ChevronUpIcon className="text-orangeDK h-5 sm:h-6 w-5 sm:w-6" aria-hidden="true" />
          ) : (
            <ChevronDownIcon className="text-orangeDK h-5 sm:h-6 w-5 sm:w-6" aria-hidden="true" />
          )}
        </div>
      </div>

      {openApplicationSteps ? (
        <div
          className="grid grid-cols-4"
          // onClick={(e) => {
          //   e.stopPropagation();
          // }}
        >
          <div className="border-r p-5 flex flex-col items-center justify-center text-center space-y-2">
            <div className="border border-orangeDK p-2 rounded-full">
              <p className="text-orangeDK h-6 w-6">1</p>
            </div>
            <p className="text-orangeDK text-md">Envoi de votre fiche locative</p>
            <p className="text-sm pb-5">
              Nous traitons dabord la fiche remplie à votre inscription, pour vous permettre de postuler rapidement aux logements.
            </p>
            <div className="w-12">
              <SVGFicheLocative />
            </div>
          </div>
          <div className="border-r p-5 flex flex-col items-center justify-between text-center space-y-2">
            <div className="border border-orangeDK p-2 rounded-full">
              <p className="text-orangeDK h-6 w-6">2</p>
            </div>
            <p className="text-orangeDK text-md">Envoi de votre dossier locatif</p>
            <p className="text-sm pb-5">
              Une fois votre fiche validée, vous complétez un dossier avec vos justificatifs, qui sera automatiquement envoyé.
            </p>
            <div className="w-16">
              <SVGDossierLocatif />
            </div>
          </div>
          <div className="border-r p-5 flex flex-col items-center justify-between text-center space-y-2">
            <div className="border border-orangeDK p-2 rounded-full">
              <p className="text-orangeDK h-6 w-6">3</p>
            </div>
            <p className="text-orangeDK text-md">Signature du bail</p>
            <p className="text-sm pb-5">
              La signature anticipée du bail rend votre candidature prioritaire, et permet de présenter votre dossier complet au
              propriétaire.
            </p>
            <div className="w-20">
              <SVGBail />
            </div>
          </div>
          <div className="border-r p-5 flex flex-col items-center justify-between text-center space-y-2">
            <div className="border border-orangeDK p-2 rounded-full">
              <p className="text-orangeDK h-6 w-6">4</p>
            </div>
            <p className="text-orangeDK text-md">Validation du propriétaire</p>
            <p className="text-sm pb-5">
              Après accord du propriétaire, DreamKeys contresigne votre bail, et vous accompagne dans votre emménagement !
            </p>
            <div className="w-20">
              <SVGProprietaire />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
