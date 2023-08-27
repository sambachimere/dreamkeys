import {
  CheckIcon,
  CloudArrowUpIcon,
  ExclamationCircleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

import { MediaWithDescription, MediaWithDescriptionAndFile } from "@/types/database/MediaWithDescription";
import { DOCUMENTS_MEDIAS_STATIC_DATA } from "@/utils/PropertyManagementTransferUtils";
import { ChangeEvent, useState } from "react";
import { MediaPreview } from "@/components/UI/MediaPreview";

export type DocumentData = {
  documents: MediaWithDescription[];
  status: boolean;
};

type UploadDocumentMediaFileProps = {
  staticData: (typeof DOCUMENTS_MEDIAS_STATIC_DATA)[keyof typeof DOCUMENTS_MEDIAS_STATIC_DATA];
  documentData: DocumentData;
  onDocumentChange?: (documentMedias: MediaWithDescriptionAndFile[]) => void;
  onDocumentUpload?: (documentMedias: MediaWithDescriptionAndFile[]) => void;
  onDocumentDelete?: (documentMedias: MediaWithDescription[]) => void;
};

export function UploadDocumentMediaFile({
  staticData,
  documentData,
  onDocumentChange,
  onDocumentUpload,
  onDocumentDelete,
}: UploadDocumentMediaFileProps) {
  const [tmpMedias, setTmpMedias] = useState<MediaWithDescriptionAndFile[]>([]);

  function handleDocumentMediasUpload(e: ChangeEvent<HTMLInputElement>) {
    const _tmpFiles = Array.from(e.target.files || []);
    const _tmpMedias: MediaWithDescriptionAndFile[] = _tmpFiles.map((file) => {
      const _tmpMedia: MediaWithDescriptionAndFile = {
        filepath: URL.createObjectURL(file),
        description: file.name,
        file: file,
      };

      return _tmpMedia;
    });

    console.log("_handleDocumentMediasUpload", _tmpMedias);
    setTmpMedias(_tmpMedias);
    onDocumentUpload?.(_tmpMedias);
    onDocumentChange?.(_tmpMedias);
  }

  function handleDocumentMediasDelete(deletedMedia: MediaWithDescription) {
    const _tmpMediaIndex = tmpMedias?.findIndex((media) => media.filepath === deletedMedia.filepath);

    if (_tmpMediaIndex > -1) {
      tmpMedias?.splice(_tmpMediaIndex, 1);
      setTmpMedias([...tmpMedias]);
    } else {
      onDocumentDelete?.([deletedMedia]);
    }

    onDocumentChange?.(tmpMedias);
  }

  return (
    <div className="rounded-[8px] border">
      <div className="flex flex-col sm:flex-row items-center sm:justify-around gap-4 p-5">
        <div className="w-[150px] flex flex-col items-center">{staticData.SVGIcon}</div>

        <div className="flex flex-col gap-3 text-center sm:w-2/3 sm:text-left px-10 sm:px-0">
          <p className="text-lg">{staticData.documentName}</p>

          <div className="sm:w-[700px] mb-5 text-sm md:text-base">
            {documentData?.status === true ? (
              <div className="text-greenDK flex items-center space-x-2">
                <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                <p>Envoyé</p>
              </div>
            ) : (
              <div className="text-orangeDK flex items-center space-x-2">
                <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                <p>Merci d'uploader la/les pièce(s).</p>
              </div>
            )}
          </div>
        </div>
        <div className="space-y-2 text-center sm:w-[300px] flex flex-col items-center sm:pr-10">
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
              // multiple
              onChange={(e) => handleDocumentMediasUpload(e)}
            />
          </div>
        </div>
      </div>

      {(documentData?.documents?.length || tmpMedias.length) > 0 && (
        <div className="grid grid-cols-2 gap-3 px-5 py-5">
          {(documentData?.documents.length > 0 ? documentData?.documents : tmpMedias)?.map(
            (documentMedia: MediaWithDescription, index: number) => (
              <div
                key={`identity_card_medias-${documentMedia.filepath}$-${index}}`}
                className="flex items-center justify-between border-[0.5px] border-grayDK px-5 py-5 rounded-[8px]"
              >
                {/* <img src={documentMedia.filepath} alt={documentMedia.filepath} className="w-[100px]" /> */}
                <MediaPreview mediaWithDescriptions={[documentMedia]} />
                <button
                  onClick={() => handleDocumentMediasDelete(documentMedia)}
                  className="flex items-center space-x-2 text-orangeDK"
                >
                  <TrashIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                  <p>Supprimer</p>
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
