import { useMemo, useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

import {
  DocumentData,
  UploadDocumentMediaFile,
} from './upload-document-media-file';
import { DOCUMENTS_MEDIAS_STATIC_DATA } from '@/lib/PropertyManagementTransferUtils';
import {
  MediaWithDescription,
  MediaWithDescriptionAndFile,
} from '@/types/database/MediaWithDescription';
import { usePropertiesStore } from '@/stores/PropertiesStore';
import { Loader } from '@/components/ui/custom/loader/loader';
import { getPropertyDocumentImageSrc } from '@/services/client/properties-documents-service';
import { PropertiesWithAllRelations } from '@/services/client/properties-service';

type SendingDocumentsProps = {};
export function SendingDocuments({}: SendingDocumentsProps) {
  const [
    selectedProperty, //
    propertyManagementTransferDocuments,
    setPropertyManagementTransferDocuments,
    setSelectedProperty,
  ] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.propertyManagementTransferDocuments,
    state.setPropertyManagementTransferDocuments,
    state.setSelectedProperty,
  ]);
  const [openProperty, setOpenProperty] = useState(true);

  const documentsDataMap = useMemo(() => {
    if (!selectedProperty?.properties_documents) {
      return {
        legal_representatives_mandate: {
          documents: [],
          status: false,
        },
        title_deeds_mandate: {
          documents: [],
          status: false,
        },
        other_document_mandate: {
          documents: [],
          status: false,
        },
      };
    }

    const _documentsDataMap = {
      legal_representatives_mandate: {
        documents: selectedProperty.properties_documents?.[0]
          .legal_representatives_mandate_path
          ? [
              {
                filepath: getPropertyDocumentImageSrc({
                  propertyDocumentImagePath:
                    selectedProperty.properties_documents?.[0]
                      .legal_representatives_mandate_path,
                }),
                description:
                  selectedProperty.properties_documents?.[0]
                    .legal_representatives_mandate_details || '',
              },
            ]
          : [],
        status: Boolean(
          selectedProperty.properties_documents?.[0]
            .legal_representatives_mandate_path,
        ),
      },
      title_deeds_mandate: {
        documents: selectedProperty.properties_documents?.[0].title_deed_path
          ? [
              {
                filepath: getPropertyDocumentImageSrc({
                  propertyDocumentImagePath:
                    selectedProperty.properties_documents?.[0].title_deed_path,
                }),
                description:
                  selectedProperty.properties_documents?.[0]
                    .title_deed_details || '',
              },
            ]
          : [],
        status: Boolean(
          selectedProperty.properties_documents?.[0].title_deed_path,
        ),
      },
      other_document_mandate: {
        documents: selectedProperty.properties_documents?.[0]
          .other_document_mandate_path
          ? [
              {
                filepath: getPropertyDocumentImageSrc({
                  propertyDocumentImagePath:
                    selectedProperty.properties_documents?.[0]
                      .other_document_mandate_path,
                }),
                description:
                  selectedProperty.properties_documents?.[0]
                    .other_document_mandate_details || '',
              },
            ]
          : [],
        status: Boolean(
          selectedProperty.properties_documents?.[0]
            .other_document_mandate_path,
        ),
      },
    };

    console.log('_documentsDataMap', _documentsDataMap);

    return _documentsDataMap;
  }, [selectedProperty]);

  function handleChangeDocumentMedias(
    transferDocumentKey: keyof typeof propertyManagementTransferDocuments,
    documentMedias: MediaWithDescriptionAndFile[],
  ) {
    console.log(
      'handleChangeDocumentMedias',
      transferDocumentKey,
      documentMedias?.[0]?.file,
    );
    setPropertyManagementTransferDocuments({
      ...propertyManagementTransferDocuments,
      [transferDocumentKey]: documentMedias?.[0]?.file,
    });
  }

  function handleDeleteDocumentMedias(
    transferDocumentKey: keyof typeof propertyManagementTransferDocuments,
    documentMedias: MediaWithDescription[],
  ) {
    if (!selectedProperty) {
      console.warn('No selected property');
      return;
    }

    console.log(
      'handleDeleteDocumentMedias',
      transferDocumentKey,
      documentMedias,
    );
    setPropertyManagementTransferDocuments({
      ...propertyManagementTransferDocuments,
      [transferDocumentKey]: null,
    });

    const _updatedSelectedProperties: PropertiesWithAllRelations = {
      ...selectedProperty,
    };

    if (
      !_updatedSelectedProperties ||
      !_updatedSelectedProperties.properties_documents
    ) {
      return;
    }

    _updatedSelectedProperties.properties_documents[0][
      transferDocumentKey + '_path'
    ] = null;

    setSelectedProperty(_updatedSelectedProperties);
  }

  if (!selectedProperty) {
    return <Loader />;
  }

  return (
    <div className="pb-20">
      <div className="space-y-5 py-5">
        <p className="text-greenDK text-xl underline sm:text-2xl md:hidden">
          Envoi des documents
        </p>

        <div className="space-y-10">
          {/* LEGAL REPRESENTATIVES */}
          <div className="space-y-5">
            <p className="font-semibold sm:leading-none">
              Afin de pouvoir débuter le transfert de gestion de votre logement,
              nous avons besoin des documents suivants :
            </p>

            <div className="shadow-shadowDK rounded-[8px]">
              <div className="space-y-5 p-5 sm:p-10">
                <p className="text-xl sm:text-2xl">
                  Mandat <span className="text-greenDK">DreamKeys</span>
                </p>
              </div>
              <hr />
              <div className="space-y-5 p-5 sm:p-10">
                <div className="space-y-2">
                  <p className="text-greenDK text-xl">
                    Pièces d’identité des représentants légaux liés au mandat
                  </p>
                  <p className="text-grayDK">Ref. DreamKeys</p>
                </div>
                <div className="space-y-2 text-sm md:text-base">
                  <p>
                    Les pièces d’identité recto et verso de{' '}
                    <span className="text-orangeDK">
                      tous les représentants légaux
                    </span>{' '}
                    de la société sont{' '}
                    <span className="text-orangeDK">obligatoires</span> pour
                    tous les biens dont vous confiez la gestion à DreamKeys.
                  </p>
                  <p>
                    Merci de mettre en ligne des pièces d'identité en{' '}
                    <span className="text-greenDK">
                      couleurs, lisibles et dans le bon sens.
                    </span>
                  </p>
                </div>
                <UploadDocumentMediaFile
                  staticData={
                    DOCUMENTS_MEDIAS_STATIC_DATA.legal_representatives
                  }
                  documentData={documentsDataMap.legal_representatives_mandate}
                  onDocumentChange={(documents) =>
                    handleChangeDocumentMedias(
                      'legal_representatives_mandate',
                      documents,
                    )
                  }
                  onDocumentDelete={(documents) =>
                    handleDeleteDocumentMedias(
                      'legal_representatives_mandate',
                      documents,
                    )
                  }
                />
              </div>
              <hr />
              <div className="space-y-5 p-5 sm:p-10">
                <div className="space-y-2">
                  <p className="text-greenDK text-xl">
                    Informations pour le versement de vos loyers
                  </p>
                  <p className="text-grayDK">Ref. DreamKeys</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xl">Versements</p>
                  <p className="text-sm md:text-base">
                    Nous avons bien enregistré les informations liées aux
                    paiements pour ce mandat.
                  </p>
                  <p className="text-sm md:text-base">
                    Afin de changer de RIB, il faut que vous alliez dans
                    l'onglet "Préférences", dans la partie "Mes détails de
                    paiement". Vous pourrez ainsi changer votre IBAN.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PROPERTY */}
          <div className="space-y-5">
            <p className="font-semibold sm:leading-none">
              Merci d’uploader le titre de propriété de votre logement :
            </p>

            <div className="shadow-shadowDK rounded-[8px]">
              <div
                className="flex cursor-pointer items-center justify-between border-b p-5 sm:p-10"
                onClick={() => setOpenProperty(!openProperty)}
              >
                <p className="text-lg sm:text-2xl">
                  <span className="text-orangeDK pr-2">!</span>{' '}
                  <span className="text-greenDK">
                    66 Avenue Des Champs-Élysées, Paris •{' '}
                  </span>
                  87 m2 – 1300 €
                </p>
                <div className="border-greenDK rounded-full border p-3">
                  {openProperty ? (
                    <ChevronUpIcon
                      className="text-greenDK h-6 w-6"
                      aria-hidden="true"
                    />
                  ) : (
                    <ChevronDownIcon
                      className="text-greenDK h-6 w-6"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>

              {openProperty && (
                <>
                  <div className="space-y-5 p-5 sm:p-10">
                    <div className="space-y-2">
                      <p className="text-greenDK text-xl">Titre de propriété</p>
                      <p className="text-grayDK">
                        66 Avenue Des Champs-Élysées, Paris • 87 m2 – 1 300 €
                      </p>
                    </div>
                    <p>
                      Les titres de propriété sont{' '}
                      <span className="text-orangeDK">obligatoires</span> pour
                      tous les biens dont vous confiez la gestion à DreamKeys.
                    </p>
                    <UploadDocumentMediaFile
                      staticData={DOCUMENTS_MEDIAS_STATIC_DATA.title_deeds}
                      documentData={documentsDataMap.title_deeds_mandate}
                      onDocumentChange={(documents) =>
                        handleChangeDocumentMedias(
                          'title_deeds_mandate',
                          documents,
                        )
                      }
                      onDocumentDelete={(documents) =>
                        handleDeleteDocumentMedias(
                          'title_deeds_mandate',
                          documents,
                        )
                      }
                    />
                  </div>
                  <hr />
                  <div className="space-y-5 p-5 sm:p-10">
                    <div className="space-y-2">
                      <p className="text-greenDK text-xl">Autres documents</p>
                      <p className="text-grayDK">
                        66 Avenue Des Champs-Élysées, Paris • 87 m2 – 1 300 €
                      </p>
                    </div>
                    <div className="space-y-2 text-sm md:text-base">
                      <p className="">
                        Vous pouvez uploader à titre{' '}
                        <span className="text-greenDK">facultatif</span> :
                      </p>
                      <ul className="list-inside list-disc pl-3">
                        <li>Bail de location et éventuels avenants</li>
                        <li>
                          État des lieux d’entrée du/des locataire(s) en place
                        </li>
                        <li>Dossier(s) locatif(s)</li>
                        <li>Acte de caution lié au bail</li>
                        <li>Diagnostics disponibles</li>
                        <li>PNO (Assurance Propriétaire Non Occupant)</li>
                      </ul>
                    </div>
                    <UploadDocumentMediaFile
                      staticData={DOCUMENTS_MEDIAS_STATIC_DATA.other_document}
                      documentData={documentsDataMap.other_document_mandate}
                      onDocumentChange={(documents) =>
                        handleChangeDocumentMedias(
                          'other_document_mandate',
                          documents,
                        )
                      }
                      onDocumentDelete={(documents) =>
                        handleDeleteDocumentMedias(
                          'other_document_mandate',
                          documents,
                        )
                      }
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
