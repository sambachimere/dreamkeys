"use client";

import { Modal } from "@/components/ui/custom/modals/modal";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getTenantDocumentMediaFileSrc } from "@/services/client/tenant-service";
import { Spinner } from "@/components/ui/custom/spinner/spinner";
import { GroupedMediaWithDescription } from "@/components/views/tenant-search/tenant-search-details/application-row-details-modal";

export type TenantDetailsCardProps = {
  groupedMediaWithDescription: GroupedMediaWithDescription;
};
export function TenantDetailsCard({ groupedMediaWithDescription }: TenantDetailsCardProps) {
  const { t } = useTranslation();
  const [showModal, setShowModal] = useState(false);
  const [currentFilepathWithType, setCurrentFilepathWithType] = useState<{
    filepath: string;
    type: string;
  }>(null);

  useEffect(() => {
    (async function fetchCurrentFilepathWithType() {
      const tenantDocumentMediaFileSrc = getTenantDocumentMediaFileSrc(
        groupedMediaWithDescription.mediaWithDescriptions[groupedMediaWithDescription.mediaWithDescriptions.length - 1]
          .filepath,
      );

      const blob = await fetch(tenantDocumentMediaFileSrc)
        .then((res) => res.blob())
        .catch((error) => {
          console.warn("Unable to fetch tenant document media file", error);
          setCurrentFilepathWithType({
            filepath: "",
            type: "error",
          });

          throw error;
        });

      setCurrentFilepathWithType({
        filepath: tenantDocumentMediaFileSrc,
        type: blob.type,
      });
    })();
  }, [groupedMediaWithDescription.mediaWithDescriptions]);

  function handleOpenDocument() {
    if (currentFilepathWithType.type.includes("application/pdf")) {
      window.open(currentFilepathWithType.filepath, "_blank");
    } else {
      setShowModal((curr) => !curr);
    }
  }

  // * RENDER GUARD
  if (!currentFilepathWithType) {
    return (
      <div className="tenant-details-document-card group flex aspect-[10/11] h-full min-w-48 flex-col items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (currentFilepathWithType.type === "error") {
    return (
      <div className="tenant-details-document-card group flex aspect-[10/11] h-full min-w-48 flex-col items-center justify-center gap-4 text-center text-red-700">
        <ExclamationTriangleIcon className="h-12 w-12" />
        <p className="">Erreur lors du chargement du document</p>

        <footer>
          <p className="cursor-pointer font-semibold group-hover:text-pinkDK" onClick={handleOpenDocument}>
            {t(groupedMediaWithDescription?.title)}
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="tenant-details-document-card group flex aspect-[10/11] h-full min-w-48 flex-col items-center justify-between">
      {currentFilepathWithType.type.includes("application/pdf") ? (
        <div className="relative aspect-[10/11] h-[80%] w-full cursor-pointer overflow-hidden rounded-xl">
          <div className="absolute z-10 h-full w-full cursor-pointer" onClick={handleOpenDocument}></div>
          <embed src={currentFilepathWithType.filepath} className="z-0 h-full w-full" />
        </div>
      ) : (
        <img
          src={currentFilepathWithType.filepath}
          alt={t(groupedMediaWithDescription.title)}
          className="aspect-[10/11] h-[80%] w-full cursor-pointer rounded-xl object-cover"
          onClick={handleOpenDocument}
        />
      )}

      <footer>
        <p className="cursor-pointer font-semibold group-hover:text-pinkDK" onClick={handleOpenDocument}>
          {t(groupedMediaWithDescription.title)}
        </p>
      </footer>

      <Modal showModal={showModal} setShowModal={setShowModal}>
        <img
          src={currentFilepathWithType.filepath}
          alt={t(groupedMediaWithDescription.title)}
          className="h-[97vh] max-h-[97vh] object-contain"
        />
      </Modal>
    </div>
  );
}
