'use client';

import { useState } from 'react';
import {
  SVGFicheLocative,
  SVGDossierLocatif,
  SVGBail,
  SVGProprietaire,
} from '@/components/ui/custom/svgs/svg-icons';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

export const TenantApplicationSteps = () => {
  const [openApplicationSteps, setOpenApplicationSteps] = useState(false);
  return (
    <div
      className="cursor-pointer rounded-md border-l-8 border-orange-600 shadow-shadowDK"
      onClick={() => setOpenApplicationSteps(!openApplicationSteps)}
    >
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="text-md font-medium text-orangeDK sm:text-lg">
          Les étapes de votre candidature chez DreamKeys
        </h2>
        <div className="rounded-full border border-orangeDK p-2">
          {openApplicationSteps ? (
            <ChevronUpIcon
              className="h-5 w-5 text-orangeDK sm:h-6 sm:w-6"
              aria-hidden="true"
            />
          ) : (
            <ChevronDownIcon
              className="h-5 w-5 text-orangeDK sm:h-6 sm:w-6"
              aria-hidden="true"
            />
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
          <div className="flex flex-col items-center justify-center space-y-2 border-r p-5 text-center">
            <div className="rounded-full border border-orangeDK p-2">
              <p className="h-6 w-6 text-orangeDK">1</p>
            </div>
            <p className="text-md text-orangeDK">
              Envoi de votre fiche locative
            </p>
            <p className="pb-5 text-sm">
              Nous traitons dabord la fiche remplie à votre inscription, pour
              vous permettre de postuler rapidement aux logements.
            </p>
            <div className="w-12">
              <SVGFicheLocative />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-2 border-r p-5 text-center">
            <div className="rounded-full border border-orangeDK p-2">
              <p className="h-6 w-6 text-orangeDK">2</p>
            </div>
            <p className="text-md text-orangeDK">
              Envoi de votre dossier locatif
            </p>
            <p className="pb-5 text-sm">
              Une fois votre fiche validée, vous complétez un dossier avec vos
              justificatifs, qui sera automatiquement envoyé.
            </p>
            <div className="w-16">
              <SVGDossierLocatif />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-2 border-r p-5 text-center">
            <div className="rounded-full border border-orangeDK p-2">
              <p className="h-6 w-6 text-orangeDK">3</p>
            </div>
            <p className="text-md text-orangeDK">Signature du bail</p>
            <p className="pb-5 text-sm">
              La signature anticipée du bail rend votre candidature prioritaire,
              et permet de présenter votre dossier complet au propriétaire.
            </p>
            <div className="w-20">
              <SVGBail />
            </div>
          </div>
          <div className="flex flex-col items-center justify-between space-y-2 border-r p-5 text-center">
            <div className="rounded-full border border-orangeDK p-2">
              <p className="h-6 w-6 text-orangeDK">4</p>
            </div>
            <p className="text-md text-orangeDK">Validation du propriétaire</p>
            <p className="pb-5 text-sm">
              Après accord du propriétaire, DreamKeys contresigne votre bail, et
              vous accompagne dans votre emménagement !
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
