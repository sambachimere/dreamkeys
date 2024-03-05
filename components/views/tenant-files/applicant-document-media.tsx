import { useEffect, useState } from 'react';

import {
  CheckIcon,
  ClockIcon,
  CloudArrowUpIcon,
  ExclamationCircleIcon,
  PauseIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

import { MediaWithDescription } from '@/types/database/MediaWithDescription';
import {
  downloadTenantDocumentMediaFile,
  downloadTenantDocumentMediasFiles,
  deleteTenantDocumentMediaFile,
  updateTenant,
  updateTenantColumns,
} from '@/services/client/tenant-service';
import { useToast } from '@/components/UI/use-toast';
import { useRouter } from 'next/navigation';
import {
  deleteGuarantorDocumentMediaFile,
  downloadGuarantorDocumentMediasFiles,
  updateGuarantorColumns,
} from '@/services/client/guarantor-service';

export function ApplicantDocumentMediaFile({
  staticData,
  documentStatus,
  rejectsReasons,
  applicantData,
  handleDocumentMediasUpload,
  handleMissingDocumentDelete,
  documentMediasSrcMap,
  missingDocumentMediaFileInput,
  setMissingDocumentMediaFileInput,
  displayMissingDocumentMediaFileInput,
  setDisplayMissingDocumentMediaFileInput,
}) {
  const { toast } = useToast();
  const router = useRouter();

  const [documents, setDocuments] = useState([]);
  const [status, setStatus] = useState(documentStatus);
  // const [reason, setReason] = useState(rejectsReasons?.[staticData.documentFoldeName] || "");

  useEffect(() => {
    // console.log("AdminApplicantDocumentMediaFile -> documentStatus: " + staticData.documentFoldeName, documentStatus);
    setStatus(documentStatus);
  }, [documentStatus]);

  useEffect(() => {
    // console.log("applicant data: " + staticData.documentFoldeName, applicantData);
    fetchDocumentMedias();
  }, [applicantData]);

  async function fetchDocumentMedias() {
    if (!applicantData?.medias) return;

    let documentMedias = [];
    if (applicantData?.applicantType === 'tenant') {
      documentMedias = await downloadTenantDocumentMediasFiles(
        applicantData?.tenant_id,
        staticData.documentFoldeName,
      );
    } else if (applicantData?.applicantType === 'guarantor') {
      documentMedias = await downloadGuarantorDocumentMediasFiles(
        applicantData?.guarantor_id,
        staticData.documentFoldeName,
      );
    }

    const images = documentMedias.map((document) => {
      return {
        fileName: document.fileName,
        fileData: URL.createObjectURL(document.fileData),
      };
    });

    setDocuments(images);
  }

  async function deleteTenantDocumentMedia(documentToDelete) {
    try {
      await deleteTenantDocumentMediaFile(
        applicantData?.tenant_id,
        staticData.documentFoldeName,
        documentToDelete.fileName,
      );

      const images = documents.filter(
        (document) => document.fileData !== documentToDelete.fileData,
      );

      setDocuments(images);

      console.log(
        'document filepath: ',
        `${applicantData?.tenant_id}/${staticData.documentFoldeName}/${documentToDelete.fileName}`,
      );
      const updatedMedias = applicantData?.medias?.filter(
        (media) =>
          media.filepath !==
          `${applicantData?.tenant_id}/${staticData.documentFoldeName}/${documentToDelete.fileName}`,
      );

      const updates = {
        [`${staticData.documentFoldeName}_status`]:
          images?.length === 0 ? null : status,
        [`${staticData.documentFoldeName}_medias`]: updatedMedias,
      };

      await updateTenantColumns({
        tenantId: applicantData?.tenant_id,
        updates,
      });

      setStatus(images?.length === 0 ? null : status);

      // router.refresh();

      toast({
        title: 'Document supprimé',
        description: 'Le document a été supprimé avec succès.',
      });
    } catch (error) {
      console.warn(error);

      toast({
        title: 'Erreur',
        description:
          'Une erreur est survenue lors de la suppression du document.',
        variant: 'orange',
      });
    }
  }

  async function deleteGuarantorDocumentMedia(documentToDelete) {
    try {
      await deleteGuarantorDocumentMediaFile(
        applicantData?.guarantor_id,
        staticData.documentFoldeName,
        documentToDelete.fileName,
      );

      const images = documents.filter(
        (document) => document.fileData !== documentToDelete.fileData,
      );

      setDocuments(images);

      console.log(
        'document filepath: ',
        `${applicantData?.guarantor_id}/${staticData.documentFoldeName}/${documentToDelete.fileName}`,
      );
      const updatedMedias = applicantData?.medias?.filter(
        (media) =>
          media.filepath !==
          `${applicantData?.guarantor_id}/${staticData.documentFoldeName}/${documentToDelete.fileName}`,
      );

      const updates = {
        [`${staticData.documentFoldeName}_status`]:
          images?.length === 0 ? null : status,
        [`${staticData.documentFoldeName}_medias`]: updatedMedias,
      };

      await updateGuarantorColumns({
        guarantorId: applicantData?.guarantor_id,
        updates,
      });

      setStatus(images?.length === 0 ? null : status);

      // router.refresh();

      toast({
        title: 'Document supprimé',
        description: 'Le document a été supprimé avec succès.',
      });
    } catch (error) {
      console.warn(error);

      toast({
        title: 'Erreur',
        description:
          'Une erreur est survenue lors de la suppression du document.',
        variant: 'orange',
      });
    }
  }

  function getDocumentStatus(status) {
    if (status === null && documents?.length === 0) {
      return (
        <div className="text-orangeDK flex items-center space-x-2">
          <ExclamationCircleIcon
            className="text-orangeDK h-6 w-6"
            aria-hidden="true"
          />
          <p>Incomplet</p>
        </div>
      );
    } else if (status === null && documents?.length !== 0) {
      return (
        <div className="flex items-center space-x-2 text-blue-500">
          <ClockIcon className="h-6 w-6" aria-hidden="true" />
          <p>En attente de validation</p>
        </div>
      );
    } else if (status === true) {
      return (
        <div className="text-greenDK flex items-center space-x-2">
          <CheckIcon className="h-6 w-6" aria-hidden="true" />
          <p>Validé</p>
        </div>
      );
    } else if (status === false) {
      return (
        <div className="text-orangeDK flex items-center space-x-2">
          <ExclamationCircleIcon
            className="text-orangeDK h-6 w-6"
            aria-hidden="true"
          />
          <p>Rejeté</p>
        </div>
      );
    }
  }

  return (
    <div className="shadow-shadowDK rounded-[8px]">
      <div className="flex flex-col items-center py-5 sm:flex-row sm:justify-around">
        <div className="flex w-[150px] flex-col items-center">
          {staticData?.SVGIcon}
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <p>{staticData?.documentName}</p>
            <span className="h-[1px] w-3 bg-black" />

            {!applicantData?.medias_missing ? (
              getDocumentStatus(status)
            ) : (
              <div className="text-orangeDK flex items-center space-x-2">
                <PauseIcon
                  className="w- text-orangeDK h-6"
                  aria-hidden="true"
                />
                <p>En attente</p>
              </div>
            )}
          </div>
          {status === false && (
            <p className="text-orangeDK">
              <span className="font-semibold">Raison du rejet:</span>{' '}
              {rejectsReasons?.[staticData.documentFoldeName]}
            </p>
          )}
          <div className="mb-5 px-5 pb-5 text-center sm:w-[700px] sm:px-0 sm:pb-0 sm:text-left">
            {staticData?.documentDescription}
          </div>
        </div>
        <div className="flex flex-col items-center space-y-2 text-center sm:w-[300px]">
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
              multiple
              onChange={handleDocumentMediasUpload}
            />
          </div>

          {(applicantData?.medias_missing === null ||
            applicantData?.medias_missing?.trim()?.length === 0) &&
            (applicantData?.medias?.length === 0 ||
              applicantData?.medias === null) && (
              <button
                onClick={setDisplayMissingDocumentMediaFileInput}
                className="underline"
              >
                Pièce manquante
              </button>
            )}
        </div>
      </div>
      {applicantData?.medias_missing?.trim()?.length !== 0 &&
        applicantData?.medias_missing !== null && (
          <div className="px-7 pb-5">
            <div className="border-grayDK flex items-center justify-between rounded-[8px] border p-5">
              <p>
                Raison de l'absence de document :{' '}
                {applicantData?.medias_missing}
              </p>

              <div className="flex items-center space-x-5">
                <button
                  onClick={setDisplayMissingDocumentMediaFileInput}
                  className="flex items-center space-x-2"
                >
                  <PencilIcon className="h-6 w-6" aria-hidden="true" />
                  <p>Modifier</p>
                </button>
                <button
                  onClick={handleMissingDocumentDelete}
                  className="text-orangeDK flex items-center space-x-2"
                >
                  <TrashIcon
                    className="text-orangeDK h-6 w-6"
                    aria-hidden="true"
                  />
                  <p>Supprimer</p>
                </button>
              </div>
            </div>
          </div>
        )}
      {displayMissingDocumentMediaFileInput &&
        (applicantData?.medias?.length === 0 ||
          applicantData?.medias === null) && (
          <div className="border-t px-7 py-5">
            <div className="w-full space-y-2">
              <label className="font-semibold">
                Pourquoi n'avez-vous pas ce document ?
              </label>
              <textarea
                name="identity_card_medias_missing"
                rows={3}
                value={missingDocumentMediaFileInput}
                placeholder="Veuillez expliquer pourquoi vous n'avez pas ce document et nous dire quand vous pourrez le transmettre."
                onChange={setMissingDocumentMediaFileInput}
                className="border-grayDK w-full rounded-[8px] border"
              />
            </div>
          </div>
        )}
      {/* {documents.map((url, index) => (
        <img key={index} src={url} alt={`Image ${index}`} />
      ))} */}
      {documents?.length > 0 && (
        <div className="grid gap-3 px-5 py-5 sm:grid-cols-2">
          {/* temp-error-type-fix? */}
          {/* {applicantData?.medias?.map((applicant_document_media: MediaWithDescription, index: number) => ( */}
          {documents?.map((document: any, index: number) => (
            <div
              key={`${document.fileName}-${index}`}
              className="border-grayDK flex items-center justify-between rounded-[8px] border-[0.5px] px-5 py-5"
            >
              {document.fileName.endsWith('.pdf') ? (
                <p>{document.fileName}</p>
              ) : (
                <img
                  src={document.fileData}
                  alt={`${staticData.documentFoldeName} image ${index}`}
                  className="w-[100px]"
                />
              )}
              <button
                onClick={() => {
                  if (applicantData?.applicantType === 'tenant') {
                    deleteTenantDocumentMedia(document);
                  } else if (applicantData?.applicantType === 'guarantor') {
                    deleteGuarantorDocumentMedia(document);
                  }
                }}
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
      {/* {applicantData?.medias?.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-3 px-5 py-5"> */}
      {/* temp-error-type-fix? */}
      {/* {applicantData?.medias?.map((applicant_document_media: MediaWithDescription, index: number) => ( */}
      {/* {applicantData?.medias?.map((applicant_document_media: any, index: number) => (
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
          ))} */}
      {/* </div>
      )} */}
    </div>
  );
}
