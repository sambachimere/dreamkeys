"use client";

import { Button } from "@/components/ui/button";
import { AvatarItem } from "@/components/ui/custom/avatar-item";
import { cn } from "@/lib/utils";
import { ApplicationWithAllRelations } from "@/services/client/application-service";
import { PlusCircleIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ApplicationStatus } from "@/components/views/tenant-search/tenant-search-details/application-status";
import { ApplicationRowDetailsModal } from "@/components/views/tenant-search/tenant-search-details/application-row-details-modal";

export type ApplicationRowProps = {
  application: ApplicationWithAllRelations;
};
export function ApplicationRow({ application }: ApplicationRowProps) {
  const { t } = useTranslation();

  const profiles = application.tenant_files.profiles;
  const tenantFiles = application.tenant_files;
  const fullname = `${profiles.first_name} ${profiles.last_name}`;

  const [showModal, setShowModal] = useState(false);

  function handleShowApplication() {
    setShowModal((curr) => !curr);
  }

  return (
    <div className="application-row mb-4 grid items-center justify-items-center gap-4 rounded-xl bg-lightGrayDK p-4 text-sm md:grid-cols-5 md:text-base">
      {/* ROW CONTENT */}
      <AvatarItem avatarSrc={profiles.avatar_url} />

      <div className="flex w-full items-center justify-center">
        <p className="font-semibold">{fullname}</p>
      </div>

      <p>{t("_PreferedRentalDurations_" + tenantFiles.prefered_rental_duration)}</p>

      <ApplicationStatus application={application} />

      <Button
        className={cn(
          "flex w-full items-center justify-center gap-2 rounded-xl border border-black bg-white px-4 py-2 text-black md:w-fit",
          "hover:border-pinkDK hover:bg-pinkDK hover:text-white",
        )}
        onClick={() => handleShowApplication()}
      >
        <PlusCircleIcon className="h-5 w-5 " />
        <p className="text-nowrap">Voir le dossier</p>
      </Button>

      {/* ROW MODAL */}
      <ApplicationRowDetailsModal application={application} showModal={showModal} setShowModal={setShowModal} />
    </div>
  );
}
