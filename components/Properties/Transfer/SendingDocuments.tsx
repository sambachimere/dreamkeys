import { useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

import { UploadDocumentMediaFile } from "./UploadDocumentMediaFile";
import { DOCUMENTS_MEDIAS_STATIC_DATA } from "@/utils/PropertyManagementTransferUtils";

type Props = {};

export function SendingDocuments({}: Props) {
  const [openProperty, setOpenProperty] = useState(true);

  return (
    <div>
      <div className="py-10 space-y-5">
        <div className="flex items-center space-x-3 text-2xl text-greenDK">
          <div className="border border-greenDK h-14 w-14 rounded-full flex items-center justify-center">
            <p>3</p>
          </div>
          <p>Envoi des documents</p>
        </div>
        <div className="space-y-10">
          <LegalRepresentatives />
          <Property openProperty={openProperty} setOpenProperty={() => setOpenProperty(!openProperty)} />
        </div>
      </div>
    </div>
  );
}

function LegalRepresentatives() {
  return (
    <div className="space-y-5">
      <p className="font-semibold sm:leading-none">
        Afin de pouvoir débuter le transfert de gestion de votre logement, nous avons besoin des documents suivants :
      </p>

      <div className="shadow-shadowDK rounded-[8px]">
        <div className="p-5 sm:p-10 space-y-5">
          <p className="text-xl sm:text-2xl">
            Mandat <span className="text-greenDK">DreamKeys</span>
          </p>
        </div>
        <hr />
        <div className="p-5 sm:p-10 space-y-5">
          <div className="space-y-2">
            <p className="text-xl text-greenDK">Pièces d’identité des représentants légaux liés au mandat</p>
            <p className="text-grayDK">Ref. DreamKeys</p>
          </div>
          <div className="space-y-2">
            <p>
              Les pièces d’identité recto et verso de <span className="text-orangeDK">tous les représentants légaux</span> de la
              société sont <span className="text-orangeDK">obligatoires</span> pour tous les biens dont vous confiez la gestion à
              DreamKeys.
            </p>
            <p>
              Merci de mettre en ligne des pièces d'identité en{" "}
              <span className="text-greenDK">couleurs, lisibles et dans le bon sens.</span>
            </p>
          </div>
          <UploadDocumentMediaFile
            staticData={DOCUMENTS_MEDIAS_STATIC_DATA.legal_representatives}
            documentData={undefined}
            handleDocumentMediasUpload={undefined}
            handleMediasDelete={undefined}
            documentMediasSrcMap={undefined}
          />
        </div>
        <hr />
        <div className="p-5 sm:p-10 space-y-5">
          <div className="space-y-2">
            <p className="text-xl text-greenDK">Informations pour le versement de vos loyers</p>
            <p className="text-grayDK">Ref. DreamKeys</p>
          </div>
          <div className="space-y-2">
            <p className="text-xl">Versements</p>
            <p>Nous avons bien enregistré les informations liées aux paiements pour ce mandat.</p>
            <p>
              Afin de changer de RIB, il faut que vous alliez dans l'onglet "Préférences", dans la partie "Mes détails de
              paiement". Vous pourrez ainsi changer votre IBAN.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Property({ openProperty, setOpenProperty }) {
  return (
    <div className="space-y-5">
      <p className="font-semibold sm:leading-none">Merci d’uploader le titre de propriété de votre logement :</p>

      <div className="shadow-shadowDK rounded-[8px]">
        <div className="flex items-center justify-between border-b p-5 sm:p-10 cursor-pointer" onClick={setOpenProperty}>
          <p className="text-xl sm:text-2xl">
            <span className="text-orangeDK pr-2">!</span>{" "}
            <span className="text-greenDK">66 Avenue Des Champs-Élysées, Paris • </span>
            87 m2 – 1300 €
          </p>
          <div className="border border-greenDK p-3 rounded-full">
            {openProperty ? (
              <ChevronUpIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
            ) : (
              <ChevronDownIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
            )}
          </div>
        </div>

        {openProperty && (
          <>
            <div className="p-5 sm:p-10 space-y-5">
              <div className="space-y-2">
                <p className="text-xl text-greenDK">Titre de propriété</p>
                <p className="text-grayDK">66 Avenue Des Champs-Élysées, Paris • 87 m2 – 1 300 €</p>
              </div>
              <p>
                Les titres de propriété sont <span className="text-orangeDK">obligatoires</span> pour tous les biens dont vous
                confiez la gestion à DreamKeys.
              </p>
              <UploadDocumentMediaFile
                staticData={DOCUMENTS_MEDIAS_STATIC_DATA.title_deeds}
                documentData={undefined}
                handleDocumentMediasUpload={undefined}
                handleMediasDelete={undefined}
                documentMediasSrcMap={undefined}
              />
            </div>
            <hr />
            <div className="p-5 sm:p-10 space-y-5">
              <div className="space-y-2">
                <p className="text-xl text-greenDK">Autres documents</p>
                <p className="text-grayDK">66 Avenue Des Champs-Élysées, Paris • 87 m2 – 1 300 €</p>
              </div>
              <div className="space-y-2">
                <p className="">
                  Vous pouvez uploader à titre <span className="text-greenDK">facultatif</span> :
                </p>
                <ul className="list-disc list-inside pl-3">
                  <li>Bail de location et éventuels avenants</li>
                  <li>État des lieux d’entrée du/des locataire(s) en place</li>
                  <li>Dossier(s) locatif(s)</li>
                  <li>Acte de caution lié au bail</li>
                  <li>Diagnostics disponibles</li>
                  <li>PNO (Assurance Propriétaire Non Occupant)</li>
                </ul>
              </div>
              <UploadDocumentMediaFile
                staticData={DOCUMENTS_MEDIAS_STATIC_DATA.other_document}
                documentData={undefined}
                handleDocumentMediasUpload={undefined}
                handleMediasDelete={undefined}
                documentMediasSrcMap={undefined}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
