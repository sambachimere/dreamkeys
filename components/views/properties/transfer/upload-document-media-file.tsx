import {
  CheckIcon,
  CloudArrowUpIcon,
  ExclamationCircleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

import {
  MediaWithDescription,
  MediaWithDescriptionAndFile,
} from '@/types/database/media-with-description';
import { DOCUMENTS_MEDIAS_STATIC_DATA } from '@/lib/property-management-transfer-utils';
import { ChangeEvent, useState } from 'react';
import { MediaPreview } from '@/components/ui/custom/media-preview';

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

    console.log('_handleDocumentMediasUpload', _tmpMedias);
    setTmpMedias(_tmpMedias);
    onDocumentUpload?.(_tmpMedias);
    onDocumentChange?.(_tmpMedias);
  }

  function handleDocumentMediasDelete(deletedMedia: MediaWithDescription) {
    const _tmpMediaIndex = tmpMedias?.findIndex(
      (media) => media.filepath === deletedMedia.filepath,
    );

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
      <div className="flex flex-col items-center gap-4 p-5 sm:flex-row sm:justify-around">
        <div className="flex w-[150px] flex-col items-center">
          {staticData.SVGIcon}
        </div>

        <div className="flex flex-col gap-3 px-10 text-center sm:w-2/3 sm:px-0 sm:text-left">
          <p className="text-lg">{staticData.documentName}</p>

          <div className="mb-5 text-sm sm:w-[700px] md:text-base">
            {documentData?.status === true ? (
              <div className="text-greenDK flex items-center space-x-2">
                <CheckIcon
                  className="text-greenDK h-6 w-6"
                  aria-hidden="true"
                />
                <p>Envoyé</p>
              </div>
            ) : (
              <div className="text-orangeDK flex items-center space-x-2">
                <ExclamationCircleIcon
                  className="text-orangeDK h-6 w-6"
                  aria-hidden="true"
                />
                <p>Merci d'uploader la/les pièce(s).</p>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col items-center space-y-2 text-center sm:w-[300px] sm:pr-10">
          <div className="hover:text-greenDK relative flex h-full w-full items-center justify-center">
            <label
              className="border-grayDK flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[8px] border border-dashed p-3 text-center"
              htmlFor="update_id_input"
            >
              <CloudArrowUpIcon className="h-10 w-10" aria-hidden="true" />
              <span>Cliquez ici pour télécharger</span>
            </label>
            <input
              className="absolute left-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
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
          {(documentData?.documents.length > 0
            ? documentData?.documents
            : tmpMedias
          )?.map((documentMedia: MediaWithDescription, index: number) => (
            <div
              key={`identity_card_medias-${documentMedia.filepath}$-${index}}`}
              className="border-grayDK flex items-center justify-between rounded-[8px] border-[0.5px] px-5 py-5"
            >
              {/* <img src={documentMedia.filepath} alt={documentMedia.filepath} className="w-[100px]" /> */}
              <MediaPreview mediaWithDescriptions={[documentMedia]} />
              <button
                onClick={() => handleDocumentMediasDelete(documentMedia)}
                className="text-orangeDK flex items-center space-x-2"
              >
                <TrashIcon
                  className="text-orangeDK h-6 w-6"
                  aria-hidden="true"
                />
                <p>Supprimer</p>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
