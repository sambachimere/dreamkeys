import {
  CheckIcon,
  CloudArrowUpIcon,
  ExclamationCircleIcon,
  PauseIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

import { MediaWithDescription } from "@/types/database/MediaWithDescription";
import { useEffect } from "react";

type Props = {
  staticData;
  applicantData;
  handleDocumentMediasUpload;
  handleMissingDocumentDelete;
  handleMediasDelete;
  documentMediasSrcMap;
  missingDocumentMediaFileInput;
  setMissingDocumentMediaFileInput;
  displayMissingDocumentMediaFileInput;
  setDisplayMissingDocumentMediaFileInput;
};

export function ApplicantDocumentMediaFile({
  staticData,
  applicantData,
  handleDocumentMediasUpload,
  handleMissingDocumentDelete,
  handleMediasDelete,
  documentMediasSrcMap,
  missingDocumentMediaFileInput,
  setMissingDocumentMediaFileInput,
  displayMissingDocumentMediaFileInput,
  setDisplayMissingDocumentMediaFileInput,
}: Props) {
  // useEffect(() => {
  //   // console.log("applicantData", applicantData);
  // }, [applicantData]);

  return (
    <div className="shadow-shadowDK rounded-[8px]">
      <div className="flex flex-col sm:flex-row items-center sm:justify-around py-5">
        <div className="w-[150px] flex flex-col items-center">{staticData?.SVGIcon}</div>
        <div className="space-y-3">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <p>{staticData?.documentName}</p>
            <span className="w-3 h-[1px] bg-black" />

            {!applicantData?.medias_missing ? (
              applicantData?.status === true ? (
                <div className="text-greenDK flex items-center space-x-2">
                  <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                  <p>Envoyé</p>
                </div>
              ) : (
                <div className="text-orangeDK flex items-center space-x-2">
                  <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                  <p>Incomplet</p>
                </div>
              )
            ) : (
              <div className="text-orangeDK flex items-center space-x-2">
                <PauseIcon className="text-orangeDK h-6 w-" aria-hidden="true" />
                <p>En attente</p>
              </div>
            )}
          </div>
          <div className="sm:w-[700px] mb-5 text-center sm:text-left px-5 sm:px-0 pb-5 sm:pb-0">
            {staticData?.documentDescription}
          </div>
        </div>
        <div className="space-y-2 text-center sm:w-[300px] flex flex-col items-center">
          <div className="relative h-full w-full flex justify-center items-center hover:text-greenDK">
            <label
              className="w-full h-full flex flex-col justify-center items-center gap-2 border border-dashed border-grayDK rounded-[8px] p-3 text-center cursor-pointer"
              htmlFor="update_id_input"
            >
              <CloudArrowUpIcon className="h-10 w-10" aria-hidden="true" />
              <span>Cliquez ici pour télécharger</span>
            </label>
            <input
              className="z-10 w-full h-full opacity-0 absolute top-0 left-0 cursor-pointer"
              type="file"
              accept="image/*, application/pdf"
              id="update_id_input"
              multiple
              onChange={handleDocumentMediasUpload}
            />
          </div>

          {(applicantData?.medias_missing === null || applicantData?.medias_missing?.trim()?.length === 0) &&
            (applicantData?.medias?.length === 0 || applicantData?.medias === null) && (
              <button onClick={setDisplayMissingDocumentMediaFileInput} className="underline">
                Pièce manquante
              </button>
            )}
        </div>
      </div>
      {applicantData?.medias_missing?.trim()?.length !== 0 && applicantData?.medias_missing !== null && (
        <div className="px-7 pb-5">
          <div className="border border-grayDK rounded-[8px] p-5 flex items-center justify-between">
            <p>Raison de l'absence de document : {applicantData?.medias_missing}</p>

            <div className="flex items-center space-x-5">
              <button onClick={setDisplayMissingDocumentMediaFileInput} className="flex items-center space-x-2">
                <PencilIcon className="h-6 w-6" aria-hidden="true" />
                <p>Modifier</p>
              </button>
              <button onClick={handleMissingDocumentDelete} className="flex items-center space-x-2 text-orangeDK">
                <TrashIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                <p>Supprimer</p>
              </button>
            </div>
          </div>
        </div>
      )}
      {displayMissingDocumentMediaFileInput && (applicantData?.medias?.length === 0 || applicantData?.medias === null) && (
        <div className="px-7 py-5 border-t">
          <div className="w-full space-y-2">
            <label className="font-semibold">Pourquoi n'avez-vous pas ce document ?</label>
            <textarea
              name="identity_card_medias_missing"
              rows={3}
              value={missingDocumentMediaFileInput}
              placeholder="Veuillez expliquer pourquoi vous n'avez pas ce document et nous dire quand vous pourrez le transmettre."
              onChange={setMissingDocumentMediaFileInput}
              className="rounded-[8px] w-full border border-grayDK"
            />
          </div>
        </div>
      )}
      {applicantData?.medias?.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-3 px-5 py-5">
          {/* temp-error-type-fix? */}
          {/* {applicantData?.medias?.map((applicant_document_media: MediaWithDescription, index: number) => ( */}
          {applicantData?.medias?.map((applicant_document_media: any, index: number) => (
            <div
              key={`identity_card_medias-${applicant_document_media.filepath}$-${index}}`}
              className="flex items-center justify-between border-[0.5px] border-grayDK px-5 py-5 rounded-[8px]"
            >
              <img
                src={documentMediasSrcMap[applicant_document_media.filepath]}
                alt={applicant_document_media.filepath}
                className="w-[100px]"
              />
              <button
                onClick={() =>
                  handleMediasDelete(applicant_document_media.filepath, applicantData?.medias, staticData.documentFoldeName)
                }
                className="flex items-center space-x-2 text-orangeDK"
              >
                <TrashIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                <p>Supprimer</p>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
