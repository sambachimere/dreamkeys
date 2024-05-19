"use client";

import { TenantApplicationSteps } from "@/components/views/tenant/tenant-application-steps";
import { classNames } from "@/lib/classNames";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { TenantApplicationCard } from "@/components/views/tenant/applications/tenant-application-card";
import { useEffect } from "react";
import { useTenantApplicationsStore } from "@/stores/tenant-applications/tenant-applications-store";
import { ApplicationWithAllRelations } from "@/services/server/application-service";

export type UserTenantApplicationsPageProps = {
  tenantFile: TenantFiles["Row"];
  applications: ApplicationWithAllRelations[];
  lastValidatedApplication: ApplicationWithAllRelations;
};
export function UserTenantApplicationsPage({
  tenantFile,
  applications,
  lastValidatedApplication,
}: UserTenantApplicationsPageProps) {
  console.log("applications", applications);

  const {
    currentApplications,
    currentLastValidatedApplication,
    setCurrentApplications,
    setCurrentLastValidatedApplication,
  } = useTenantApplicationsStore();

  useEffect(() => {
    setCurrentApplications(applications);
    setCurrentLastValidatedApplication(lastValidatedApplication);
  }, [applications, lastValidatedApplication]);

  function displayTenantFileStatus() {
    if (tenantFile?.file_is_complete) {
      return (
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
          <p className="text-lg">Statut de votre dossier locatif</p>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full bg-[#21B86E] px-4 py-2 text-white">
            {/* <CheckCircleIcon className="h-6" /> */}
            <p>Approuvé</p>
          </div>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-3">
          <p className="text-lg">Statut de votre dossier locatif</p>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full bg-[#FFCF00] px-4 py-2 text-blackDK">
            {/* <ExclamationCircleIcon className="h-6" /> */}
            <p>En cours</p>
          </div>
        </div>
      );
    }
  }

  return (
    <>
      <div className="m-5 space-y-7 text-blackDK">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
          <h1 className="text-3xl font-semibold sm:text-5xl">Mes candidatures</h1>
          <a
            href="/appartements"
            target="_blank"
            rel="noopener"
            className="inline-block w-fit rounded-md border border-blackDK px-4 py-2 font-medium hover:shadow-md lg:text-xl"
          >
            Trouver un logement
          </a>
        </div>

        {displayTenantFileStatus()}

        <TenantApplicationSteps />

        {currentLastValidatedApplication ? (
          <TenantApplicationCard application={currentLastValidatedApplication} />
        ) : applications?.length > 0 ? (
          <div className="pending-applications-list">
            <p className="mb-5 text-xl font-semibold">Mes candidatures déposées</p>

            <div className="flex flex-col gap-4">
              {currentApplications.map((currentApplication) => (
                <TenantApplicationCard
                  key={`${currentApplication.application_id}-${currentApplication.properties.property_id}`}
                  application={currentApplication}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className={classNames("mb-8 rounded-md border-l-8 border-greenDK p-4 shadow-shadowDK")}>
            <h2 className="text-md">
              Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
              <a
                href="/appartements"
                target="_blank"
                rel="noopener noreferrer"
                className="text-greenDK underline hover:no-underline"
              >
                cliquez-ici !
              </a>
            </h2>
          </div>
        )}
      </div>
    </>
  );
}
