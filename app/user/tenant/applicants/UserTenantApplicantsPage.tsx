"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { TenantApplicationSteps } from "@/components/UI/TenantApplicationSteps";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { DossierLocatifCard } from "@/components/UI/DossierLocatifCard";
import { useUser } from "@supabase/auth-helpers-react";
import { TenantFiles, getTenantFilesByUserId, updateTenantFile } from "@/services/client/TenantFilesService";
import { Tenants, deleteTenantById, getTenantsByTenantFileId } from "@/services/client/TenantService";
import { Guarantors, deleteGuarantorById, getGuarantorsByTenantFileId } from "@/services/client/GuarantorService";
import { DeleteModal } from "@/components/UI/Modal/DeleteModal";
import { trimTenantFile } from "@/lib/TenantFileUtils";

export const UserTenantApplicantsPage = ({ session, tenantFile, tenants }) => {
  const router = useRouter();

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
      <div className="sm:m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Dossier locatif</h1>

        <TenantApplicationSteps />

        <div
          className={`border-l-8 ${
            tenantFile?.file_is_complete ? "border-greenDK" : "border-orangeDK"
          } rounded-md shadow-shadowDK mb-8 p-4 pr-7 flex items-center justify-between`}
        >
          <div>
            {tenantFile?.file_is_complete ? (
              <>
                <h2 className="text-lg font-medium text-greenDK mb-2">Votre dossier locatif est désormais complet</h2>
                <p>
                  Vous pouvez suivre l'avancée de vos candidatures ou postuler à d'autres logements qui vous intéressent sur la
                  plateforme.
                </p>
              </>
            ) : (
              <>
                {/* TODO: */}
                <h2 className="text-lg font-medium text-orangeDK">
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
            <div>
              <Link href="/user/tenant/applications" className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
                Rechercher un logement
              </Link>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <h3 className="text-greenDK text-2xl">Mes informations générales</h3>
          <div className="shadow-shadowDK rounded-[8px] p-10 space-y-5">
            <div className="flex items-center justify-between sm:w-1/2">
              <div className="space-y-5">
                <p className="text-grayDK">Composition de la location</p>
                <p className="text-grayDK">Emménagement souhaité</p>
                <p className="text-grayDK">Durée souhaitée</p>
              </div>
              <div className="space-y-5">
                <p className="">{tenantFile?.rental_composition ? tenantFile?.rental_composition : "À compléter"}</p>
                <p className="">
                  {tenantFile?.prefered_move_in_timescope ? tenantFile?.prefered_move_in_timescope : "À compléter"}
                </p>
                <p className="">{tenantFile?.prefered_rental_duration ? tenantFile?.prefered_rental_duration : "À compléter"}</p>
              </div>
            </div>
            <div>
              <Link href="/user/tenant/informations-generales" className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
                Modifier
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="text-greenDK text-2xl">Dossier locatif</h3>

          <div>
            {tenants?.map((tenant) => {
              return (
                <div
                  key={tenant.tenant_id}
                  className="grid sm:grid-cols-3 gap-10 pb-10 mb-10  border-b border-dashed border-grayDK"
                >
                  <DossierLocatifCard
                    key={tenant.tenant_id}
                    applicant={tenant}
                    displayDeleteApplicantModal={() =>
                      setDeleteApplicant({ displayModal: true, applicantType: "tenant", applicantId: tenant.tenant_id })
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
                      )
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
                    className="rounded-[8px] border border-dashed w-full h-full flex grow items-center justify-center p-5"
                  >
                    <div className="flex items-center space-x-1 h-full">
                      <PlusCircleIcon className="text-grayDK h-10 w-10" aria-hidden="true" />
                      <p className="text-grayDK">Ajouter un garant</p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          <Link
            href={{
              pathname: "/user/tenant/applicants/new",
              query: { guarantor: false, tenant_file_id: tenantFile?.tenant_file_id },
            }}
            className="flex items-center space-x-1"
          >
            <PlusCircleIcon className="text-greenDK h-10 w-10" aria-hidden="true" />
            <p className="">Ajouter un locataire</p>
          </Link>
        </div>
      </div>
    </>
  );
};
