import { useEffect, useState } from "react";
import FsLightbox from "fslightbox-react";
import { useRouter } from "next/navigation";

import {
  CheckIcon,
  ClockIcon,
  ExclamationCircleIcon,
  MagnifyingGlassIcon,
  PauseIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";

import { downloadTenantDocumentMediasFiles, updateTenantColumns } from "@/services/client/tenant-service";
import { downloadGuarantorDocumentMediasFiles, updateGuarantorColumns } from "@/services/client/guarantor-service";

import { classNames } from "@/lib/classNames";
import { isPdf } from "@/lib/utils";

export function AdminApplicantDocumentMediaFile({
  staticData,
  applicantData,
  documentStatus,
  rejectsReasons,
  handleMissingDocumentDelete,
  missingDocumentMediaFileInput,
  setMissingDocumentMediaFileInput,
  displayMissingDocumentMediaFileInput,
  setDisplayMissingDocumentMediaFileInput,
}) {
  const { toast } = useToast();
  const router = useRouter();

  const [documents, setDocuments] = useState([]);
  const [openPdfDialog, setOpenPdfDialog] = useState(null);
  const [status, setStatus] = useState(documentStatus);
  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });
  const [showRejectDocumentModal, setShowRejectDocumentModal] = useState(false);
  const [reason, setReason] = useState(rejectsReasons?.[staticData.documentFoldeName] || "");

  useEffect(() => {
    // console.log("AdminApplicantDocumentMediaFile -> documentStatus: " + staticData.documentFoldeName, documentStatus);
    setStatus(documentStatus);
  }, [documentStatus]);

  useEffect(() => {
    // console.log("AdminApplicantDocumentMediaFile -> rejectsReasons: " + staticData.documentFoldeName, rejectsReasons);
    setReason(rejectsReasons?.[staticData.documentFoldeName] || "");
  }, [rejectsReasons]);

  useEffect(() => {
    fetchDocumentMedias();
  }, [applicantData]);

  async function fetchDocumentMedias() {
    if (!applicantData?.medias) return;

    let documentMedias = [];
    if (applicantData?.applicantType === "tenant") {
      documentMedias = await downloadTenantDocumentMediasFiles(applicantData?.tenant_id, staticData.documentFoldeName);
    } else if (applicantData?.applicantType === "guarantor") {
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

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  function getDocumentStatus(status) {
    // console.log("AdminApplicantDocumentMediaFile -> getDocumentStatus" + staticData.documentFoldeName, status);
    if (status === null && documents.length === 0) {
      return (
        <div className="flex items-center space-x-2 text-orangeDK">
          <ExclamationCircleIcon className="h-6 w-6 text-orangeDK" aria-hidden="true" />
          <p>Incomplet</p>
        </div>
      );
    } else if (status === null && documents.length !== 0) {
      return (
        <div className="flex items-center space-x-2 text-blue-500">
          <ClockIcon className="h-6 w-6" aria-hidden="true" />
          <p>En attente de validation</p>
        </div>
      );
    } else if (status === true) {
      return (
        <div className="flex items-center space-x-2 text-greenDK">
          <CheckIcon className="h-6 w-6" aria-hidden="true" />
          <p>Validé</p>
        </div>
      );
    } else if (status === false) {
      return (
        <div className="flex items-center space-x-2 text-orangeDK">
          <ExclamationCircleIcon className="h-6 w-6 text-orangeDK" aria-hidden="true" />
          <p>Rejeté</p>
        </div>
      );
    }
  }

  async function handleValidateTenantDocument() {
    try {
      const updates = {
        [`${staticData.documentFoldeName}_status`]: true,
      };

      // TODO: replace by a specifc admin function
      await updateTenantColumns({
        tenantId: applicantData?.tenant_id,
        updates,
      });

      setStatus(true);

      router.refresh();

      toast({
        title: "Document validé",
        description: "Le document a été validé avec succès.",
      });
    } catch (error) {
      console.warn(error);

      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la validation du document.",
        variant: "orange",
      });
    }
  }

  async function handleValidateGuarantorDocument() {
    try {
      const updates = {
        [`${staticData.documentFoldeName}_status`]: true,
      };

      // TODO: replace by a specifc admin function
      await updateGuarantorColumns({
        guarantorId: applicantData?.guarantor_id,
        updates,
      });

      setStatus(true);

      router.refresh();

      toast({
        title: "Document validé",
        description: "Le document a été validé avec succès.",
      });
    } catch (error) {
      console.warn(error);

      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la validation du document.",
        variant: "orange",
      });
    }
  }

  async function handleTenantRejectReason() {
    try {
      const updatedReasons = {
        ...(rejectsReasons as {}),
        [staticData.documentFoldeName]: reason,
      };

      const updates = {
        documents_rejects_reasons: updatedReasons,
        [`${staticData.documentFoldeName}_status`]: false,
      };

      // TODO: replace by a specifc admin function
      await updateTenantColumns({
        tenantId: applicantData?.tenant_id,
        updates,
      });

      setStatus(false);
    } catch (error) {
      console.warn(error);
    } finally {
      setShowRejectDocumentModal(false);
      toast({
        title: "Raison du rejet envoyée",
      });
    }
  }

  async function handleGuarantorRejectReason() {
    try {
      const updatedReasons = {
        ...(rejectsReasons as {}),
        [staticData.documentFoldeName]: reason,
      };

      const updates = {
        documents_rejects_reasons: updatedReasons,
        [`${staticData.documentFoldeName}_status`]: false,
      };

      // TODO: replace by a specifc admin function
      await updateGuarantorColumns({
        guarantorId: applicantData?.guarantor_id,
        updates,
      });

      setStatus(false);
    } catch (error) {
      console.warn(error);
    } finally {
      setShowRejectDocumentModal(false);
      toast({
        title: "Raison du rejet envoyée",
      });
    }
  }
  return (
    <div className="rounded-[8px] shadow-shadowDK">
      <div className="flex flex-col items-center py-5 sm:flex-row sm:justify-around">
        <div className="flex w-[150px] flex-col items-center">{staticData?.SVGIcon}</div>
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-3 sm:justify-start">
            <p>{staticData?.documentName}</p>
            <span className="h-[1px] w-3 bg-black" />

            {!applicantData?.medias_missing ? (
              // documentStatus === true ? (
              getDocumentStatus(status)
            ) : (
              <div className="flex items-center space-x-2 text-orangeDK">
                <PauseIcon className="w- h-6 text-orangeDK" aria-hidden="true" />
                <p>En attente</p>
              </div>
            )}
          </div>
          {status === false && (
            <p className="text-orangeDK">
              <span className="font-semibold">Raison du rejet:</span> {reason}
            </p>
          )}
          <div className="mb-5 px-5 pb-5 text-center sm:w-[700px] sm:px-0 sm:pb-0 sm:text-left">
            {staticData?.documentDescription}
          </div>
        </div>
        <div className="flex items-center gap-5 text-center">
          <button
            className={classNames(
              "border border-greenDK px-4 py-2 text-xl text-greenDK",
              status && "cursor-not-allowed opacity-50",
              status === null && documents.length === 0 && "cursor-not-allowed opacity-50",
            )}
            onClick={
              applicantData.applicantType === "tenant" ? handleValidateTenantDocument : handleValidateGuarantorDocument
            }
            disabled={status}
            aria-disabled={status}
          >
            Valider
          </button>

          <div className="flex items-center justify-center">
            <Dialog open={showRejectDocumentModal} onOpenChange={setShowRejectDocumentModal}>
              <DialogTrigger
                className={classNames(
                  "border border-red-500 px-4 py-2 text-xl text-red-500",
                  ((status === null && documents.length === 0) || status === false) && "cursor-not-allowed opacity-50",
                )}
                disabled={(status === null && documents.length === 0) || status === false}
                aria-disabled={(status === null && documents.length === 0) || status === false}
              >
                Rejeter
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Veuillez indiquer la raison du rejet</DialogTitle>
                </DialogHeader>

                <div className="w-full space-y-4">
                  <input
                    type="text"
                    name="reject_reason"
                    value={reason}
                    placeholder="Raison du rejet"
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full rounded-full border border-grayDK"
                  />
                  <button
                    onClick={
                      applicantData.applicantType === "tenant" ? handleTenantRejectReason : handleGuarantorRejectReason
                    }
                    className="rounded-full bg-orangeDK px-4 py-2 font-semibold text-white "
                  >
                    Envoyer
                  </button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
      {applicantData?.medias_missing?.trim()?.length !== 0 && applicantData?.medias_missing !== null && (
        <div className="px-7 pb-5">
          <div className="flex items-center justify-between rounded-[8px] border border-grayDK p-5">
            <p>Raison de l'absence de document : {applicantData?.medias_missing}</p>

            <div className="flex items-center space-x-5">
              <button onClick={setDisplayMissingDocumentMediaFileInput} className="flex items-center space-x-2">
                <PencilIcon className="h-6 w-6" aria-hidden="true" />
                <p>Modifier</p>
              </button>
              <button onClick={handleMissingDocumentDelete} className="flex items-center space-x-2 text-orangeDK">
                <TrashIcon className="h-6 w-6 text-orangeDK" aria-hidden="true" />
                <p>Supprimer</p>
              </button>
            </div>
          </div>
        </div>
      )}
      {displayMissingDocumentMediaFileInput &&
        (applicantData?.medias?.length === 0 || applicantData?.medias === null) && (
          <div className="border-t px-7 py-5">
            <div className="w-full space-y-2">
              <label className="font-semibold">Pourquoi n'avez-vous pas ce document ?</label>
              <textarea
                name="identity_card_medias_missing"
                rows={3}
                value={missingDocumentMediaFileInput}
                placeholder="Veuillez expliquer pourquoi vous n'avez pas ce document et nous dire quand vous pourrez le transmettre."
                onChange={setMissingDocumentMediaFileInput}
                className="w-full rounded-[8px] border border-grayDK"
              />
            </div>
          </div>
        )}

      {documents?.length > 0 ? (
        <div className="mb-8 flex flex-col gap-4 p-5">
          <div className="grid gap-2 rounded-md border sm:grid-cols-5">
            {documents?.map((document, index: number) =>
              isPdf(document.fileName) ? (
                <div>
                  <div key={`${document.fileName}-${index}`} className="group relative border-r">
                    <iframe src={document.fileData} title="PDF Viewer" className="aspect-square max-h-52 w-full" />
                    <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <Dialog open={openPdfDialog === index} onOpenChange={() => setOpenPdfDialog(null)}>
                        {/* <DialogTrigger asChild> */}
                        <button onClick={() => setOpenPdfDialog(index)}>
                          <MagnifyingGlassIcon className="w-7 cursor-pointer text-white hover:text-greenDK" />
                        </button>
                        {/* </DialogTrigger> */}
                        <DialogContent className="flex flex-col items-center md:max-w-fit">
                          <iframe
                            src={document.fileData}
                            title="PDF Viewer"
                            className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                          />
                          <div className="mt-2 flex items-center justify-center gap-10">
                            <button
                              onClick={() => setOpenPdfDialog(null)}
                              className="rounded-full border border-orangeDK px-5 py-2 text-orangeDK"
                            >
                              Fermer
                            </button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={`${document.fileName}-${index}`} className="group relative border-r">
                  <img
                    src={document.fileData}
                    alt={`${staticData.documentFoldeName} image ${index}`}
                    className="aspect-square w-full object-cover object-center"
                  />
                  <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                    <button title="zoom" type="button" onClick={() => toggleLightboxOnSlide(index)}>
                      <MagnifyingGlassIcon className="w-7 text-white hover:text-greenDK" />
                    </button>
                  </div>
                </div>
              ),
            )}

            <FsLightbox
              toggler={lightboxController.toggler}
              sources={[...documents?.map((document) => document.fileData)]}
              types={[...new Array(documents?.length).fill("image")]}
              slide={lightboxController.slide}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
