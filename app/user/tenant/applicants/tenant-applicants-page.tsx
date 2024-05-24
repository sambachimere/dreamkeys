"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { TenantApplicationSteps } from "@/components/views/tenant/tenant-application-steps";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { DossierLocatifCard } from "@/components/views/tenant/dossier-locatif-card";
import { deleteTenantById } from "@/services/client/tenant-service";
import { deleteGuarantorById } from "@/services/client/guarantor-service";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";
import { useTranslation } from "react-i18next";

export const TenantApplicantsPage = ({ session, tenantFile, tenants }) => {
  const router = useRouter();
  const { t } = useTranslation();

  const [deleteApplicant, setDeleteApplicant] = useState({
    displayModal: false,
    applicantType: "",
    applicantId: "",
  });

  async function handleDeleteApplicant() {
    if (!deleteApplicant.applicantId || !deleteApplicant.applicantType) {
      return;
    }
    if (deleteApplicant.applicantType === "tenant") {
      await deleteTenantById({ tenantId: deleteApplicant.applicantId });
      // getTenants();
    } else if (deleteApplicant.applicantType === "guarantor") {
      await deleteGuarantorById({ guarantorId: deleteApplicant.applicantId });
      // getGuarantors();
    }

    router.refresh();

    setDeleteApplicant({ ...deleteApplicant, displayModal: false });
  }

  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-3xl font-semibold sm:text-5xl">Dossier locatif</h1>

        <TenantApplicationSteps />

        <div
          className={`border-l-8 ${
            tenantFile?.file_is_complete ? "border-greenDK" : "border-orangeDK"
          } mb-8 flex items-center justify-between rounded-md p-4 pr-7 shadow-shadowDK`}
        >
          <div>
            {tenantFile?.file_is_complete ? (
              <>
                <h2 className="mb-2 text-lg font-medium text-greenDK">Votre dossier locatif est désormais complet</h2>
                <p>
                  Vous pouvez suivre l'avancée de vos candidatures ou postuler à d'autres logements qui vous intéressent
                  sur la plateforme.
                </p>
              </>
            ) : (
              <>
                {/* TODO: */}
                <h2 className="text-base font-medium text-orangeDK md:text-lg">
                  Vos candidatures seront présentées après validation de votre dossier
                </h2>
                {/* <h2 className="text-lg font-medium text-orangeDK">Veuillez compléter votre dossier locatif</h2> */}
                {/* <p className="mt-2">Il vous reste à compléter les documents des personnes suivantes :</p> */}
              </>
            )}
            {/* TODO: */}
            {/* <ul className="text-orangeDK list-disc pl-10">
              {tenants?.map((tenant) => {
                return (
                  <div>
                    {!tenant.file_is_complete && (
                      <li key={tenant.tenant_id}>
                        <Link
                          href={{
                            pathname: `/user/tenant/applicants/${tenant.tenant_id}`,
                            query: { guarantor: false },
                          }}
                        >
                          {tenant.firstname} {tenant.lastname}
                        </Link>
                      </li>
                    )}
                    {guarantors?.map(
                      (guarantor) =>
                        !guarantor.file_is_complete &&
                        guarantor.tenant_id === tenant.tenant_id && (
                          <li key={guarantor.guarantor_id}>
                            <Link
                              href={{
                                pathname: `/user/tenant/applicants/${guarantor.guarantor_id}}`,
                                query: { guarantor: true },
                              }}
                            >
                              {guarantor.firstname} {guarantor.lastname}
                            </Link>
                          </li>
                        )
                    )}
                  </div>
                );
              })}
            </ul> */}
          </div>
          {tenantFile?.file_is_complete && (
            <Link href="/user/tenant/applications">
              <button className="mt-5 rounded-full bg-greenDK px-4 py-2 text-white hover:bg-opacity-90">
                Rechercher un logement
              </button>
            </Link>
          )}
        </div>

        <div className="space-y-5">
          <h3 className="text-xl font-semibold text-black md:text-2xl">Mes informations générales</h3>

          <div className="space-y-5 rounded-[8px] p-5 shadow-shadowDK md:p-10">
            <div className="flex items-center justify-between sm:w-1/2 md:mb-10">
              <div className="space-y-5 text-sm md:text-base">
                <p className="text-black">Composition de la location</p>
                <p className="text-black">Emménagement souhaité</p>
                <p className="text-black">Durée souhaitée</p>
              </div>
              <div className="space-y-5 text-sm md:text-base">
                {tenantFile?.rental_composition ? (
                  <p className="font-semibold text-black">
                    {t("_RentalCompositions_" + tenantFile?.rental_composition)}
                  </p>
                ) : (
                  <p className="text-pinkDK">À compléter</p>
                )}
                {tenantFile?.prefered_move_in_timescope ? (
                  <p className="font-semibold text-black">
                    {t("_PreferedMoveInTimescopes_" + tenantFile?.prefered_move_in_timescope)}
                  </p>
                ) : (
                  <p className="text-pinkDK">À compléter</p>
                )}
                {tenantFile?.prefered_rental_duration ? (
                  <p className="font-semibold text-black">
                    {t("_PreferedRentalDurations_" + tenantFile?.prefered_rental_duration)}
                  </p>
                ) : (
                  <p className="text-pinkDK">À compléter</p>
                )}
              </div>
            </div>

            <div>
              <Link
                href="/user/tenant/informations-generales"
                className="rounded-full bg-pinkDK px-4 py-2 text-white hover:bg-opacity-90"
              >
                Modifier
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="text-xl font-semibold text-black md:text-2xl">Dossier locatif</h3>

          <div className="flex flex-col gap-4">
            {tenants?.map((tenant) => {
              return (
                <div
                  key={tenant.tenant_id}
                  className="mb-10 grid gap-10 border-b border-dashed  border-grayDK pb-10 sm:grid-cols-3"
                >
                  <DossierLocatifCard
                    key={tenant.tenant_id}
                    applicant={tenant}
                    displayDeleteApplicantModal={() =>
                      setDeleteApplicant({
                        displayModal: true,
                        applicantType: "tenant",
                        applicantId: tenant.tenant_id,
                      })
                    }
                  />
                  {tenant?.guarantors?.map(
                    (guarantor) =>
                      guarantor.tenant_id === tenant.tenant_id && (
                        <DossierLocatifCard
                          key={guarantor.guarantor_id}
                          applicant={guarantor}
                          isGuarantor
                          displayDeleteApplicantModal={() =>
                            setDeleteApplicant({
                              displayModal: true,
                              applicantType: "guarantor",
                              applicantId: guarantor.guarantor_id,
                            })
                          }
                        />
                      ),
                  )}
                  {deleteApplicant.displayModal && (
                    <DeleteModal
                      openModal={deleteApplicant.displayModal}
                      setOpenModal={() =>
                        setDeleteApplicant({
                          ...deleteApplicant,
                          displayModal: !deleteApplicant.displayModal,
                        })
                      }
                      text={deleteApplicant.applicantType === "tenant" ? "ce locataire" : "ce garant"}
                      handleDelete={handleDeleteApplicant}
                    />
                  )}
                  <Link
                    href={{
                      pathname: "/user/tenant/applicants/new",
                      query: { guarantor: true, tenant_id: tenant.tenant_id },
                    }}
                    className="flex h-full w-full grow items-center justify-center rounded-[8px] border border-dashed p-5"
                  >
                    <div className="group flex h-full items-center space-x-1">
                      <PlusCircleIcon className="h-10 w-10 text-grayDK group-hover:text-pinkDK" aria-hidden="true" />
                      <p className="text-grayDK group-hover:text-black">Ajouter un garant</p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          <Link
            href={{
              pathname: "/user/tenant/applicants/new",
              query: {
                guarantor: false,
                tenant_file_id: tenantFile?.tenant_file_id,
              },
            }}
            className="group flex items-center space-x-1"
          >
            <PlusCircleIcon className="h-10 w-10 text-pinkDK" aria-hidden="true" />
            <p className="group-hover:text-pinkDK">Ajouter un locataire</p>
          </Link>
        </div>
      </div>
    </>
  );
};
