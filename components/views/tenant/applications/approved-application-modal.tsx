"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ApplicationWithAllRelations } from "@/services/client/application-service";
import { getApplicationCountByPropertyId, getPublicUrlPropertyPhotos } from "@/services/client/properties-service";
import { Modal } from "@/components/ui/custom/modals/modal";
import { Button } from "@/components/ui/button";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import { TenantLeaseSignatureModal } from "@/components/views/tenant/applications/tenant-lease-signature-modal";

export type ApprovedApplicationModalProps = {
  application: ApplicationWithAllRelations;
  children?: React.ReactNode;
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
  backdropClassnames?: string;
  className?: string;
  backdropClickThrough?: boolean;
};
export function ApprovedApplicationModal({
  application,
  children,
  showModal,
  setShowModal,
  backdropClassnames,
  className,
  backdropClickThrough = true,
}: ApprovedApplicationModalProps) {
  const propertyPhotos = getPublicUrlPropertyPhotos(application.properties.property_photos as PropertyPhoto[]);
  const properties = application.properties;

  const [applicationCount, setApplicationCount] = useState(0);
  const [showSignatureModal, setShowSignatureModal] = useState(false);

  useEffect(() => {
    async function fetchApplicationCount() {
      const count = await getApplicationCountByPropertyId({ propertyId: application.properties.property_id });
      setApplicationCount(count);
    }
    fetchApplicationCount();
  }, [application]);

  function handleSigneLeaseClick() {
    setShowSignatureModal(true);
  }

  return (
    <Modal
      {...{ children, showModal, setShowModal, backdropClassnames, backdropClickThrough }}
      className={cn(className, "h-fit min-h-fit rounded-xl bg-white p-4 md:p-8")}
    >
      <div className="tenant-application-card flex h-full flex-col items-center justify-between gap-8 text-center">
        <header>
          <p className="text-5xl font-semibold">Félicitation {application.tenant_files.profiles.first_name} !</p>
        </header>

        <div className="flex flex-col gap-4 px-0 text-center md:px-8">
          <p>Votre demande de location a été approuvée par le propriétaire.</p>

          {applicationCount > 1 ? (
            <p>Cependant, veuillez prendre note que {applicationCount} autres candidats ont également été retenus.</p>
          ) : (
            <p>Cependant, veuillez prendre note si d'autres candidats ont également été retenus.</p>
          )}

          <p>Le premier à signer le bail deviendra le nouveau locataire.</p>
        </div>

        <div className="flex h-24 w-full items-center justify-between gap-8 border-y py-2 text-sm md:px-4">
          <div className="flex w-full items-center justify-start gap-4">
            <img
              src={propertyPhotos?.[0]?.url}
              alt={properties.agency_address}
              className="aspect-square h-16 min-h-16 w-16 min-w-16 rounded-xl object-cover"
            />
            <div className="flex h-full flex-col gap-2 text-left">
              <p className="font-semibold">{properties.address}</p>
              <p>{`${properties.surface}m² - ${properties.rent}€ cc`}</p>
              {/* {propertyPhotos?.[0]?.url} */}
            </div>
          </div>

          <div className="hidden w-full shrink-[2.5] items-center justify-end gap-2 text-greenDK md:flex">
            <div className="aspect-square  h-2 w-2 rounded-full bg-greenDK shadow-shadowGreenDK"></div>
            <p className="font-semibold">Dossier accepté</p>
          </div>
        </div>

        <footer>
          <Button variant="gradientDK" className="px-12 py-6 text-base" onClick={handleSigneLeaseClick}>
            Signer le bail de location
          </Button>
        </footer>

        <TenantLeaseSignatureModal
          currentApplication={application}
          show={showSignatureModal}
          setShow={setShowSignatureModal}
        />
      </div>
    </Modal>
  );
}
