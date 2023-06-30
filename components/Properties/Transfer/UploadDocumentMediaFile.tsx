import { CheckIcon, CloudArrowUpIcon, ExclamationCircleIcon, TrashIcon } from "@heroicons/react/24/outline";

import { MediaWithDescription } from "@/types/database/MediaWithDescription";
import { SVGPasseport } from "@/public/SVGIcons";

type Props = {
  staticData;
  documentData;
  handleDocumentMediasUpload;
  handleMediasDelete;
  documentMediasSrcMap;
};

export function UploadDocumentMediaFile({
  staticData,
  documentData,
  handleDocumentMediasUpload,
  handleMediasDelete,
  documentMediasSrcMap,
}: Props) {
  return (
    <div className="rounded-[8px] border">
      <div className="flex flex-col sm:flex-row items-center sm:justify-around py-5">
        <div className="w-[150px] flex flex-col items-center">{staticData.SVGIcon}</div>
        <div className="flex flex-col gap-3 text-center sm:text-left px-10 sm:px-0">
          <p className="text-lg">{staticData.documentName}</p>

          <div className="sm:w-[700px] mb-5">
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
        </div>
      </div>
      {documentData?.medias?.length > 0 && (
        <div className="grid grid-cols-2 gap-3 px-5 py-5">
          {documentData?.medias?.map((document_media: MediaWithDescription, index: number) => (
            <div
              key={`identity_card_medias-${document_media.filepath}$-${index}}`}
              className="flex items-center justify-between border-[0.5px] border-grayDK px-5 py-5 rounded-[8px]"
            >
              <img src={documentMediasSrcMap[document_media.filepath]} alt={document_media.filepath} className="w-[100px]" />
              <button
                onClick={() => handleMediasDelete(document_media.filepath, documentData?.medias, staticData.documentFoldeName)}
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
