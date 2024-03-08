'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { TenantApplicationSteps } from '@/components/views/tenant/tenant-application-steps';
import { PlusCircleIcon } from '@heroicons/react/24/solid';
import { DossierLocatifCard } from '@/components/views/tenant/dossier-locatif-card';
import {
  TenantFiles,
  getTenantFilesByUserId,
  updateTenantFile,
} from '@/services/client/tenant-files-service';
import {
  Tenants,
  deleteTenantById,
  getTenantsByTenantFileId,
} from '@/services/client/tenant-service';
import {
  Guarantors,
  deleteGuarantorById,
  getGuarantorsByTenantFileId,
} from '@/services/client/guarantor-service';
import { DeleteModal } from '@/components/ui/custom/modals/delete-modal';
import { trimTenantFile } from '@/lib/TenantFileUtils';

export const TenantApplicantsPage = ({ session, tenantFile, tenants }) => {
  const router = useRouter();

  const [deleteApplicant, setDeleteApplicant] = useState({
    displayModal: false,
    applicantType: '',
    applicantId: '',
  });

  async function handleDeleteApplicant() {
    if (!deleteApplicant.applicantId || !deleteApplicant.applicantType) {
      return;
    }
    if (deleteApplicant.applicantType === 'tenant') {
      await deleteTenantById({ tenantId: deleteApplicant.applicantId });
      // getTenants();
    } else if (deleteApplicant.applicantType === 'guarantor') {
      await deleteGuarantorById({ guarantorId: deleteApplicant.applicantId });
      // getGuarantors();
    }

    router.refresh();

    setDeleteApplicant({ ...deleteApplicant, displayModal: false });
  }

  return (
    <>
      <div className="space-y-10 sm:m-5">
        <h1 className="text-3xl font-semibold sm:text-5xl">Dossier locatif</h1>

        <TenantApplicationSteps />

        <div
          className={`border-l-8 ${
            tenantFile?.file_is_complete ? 'border-greenDK' : 'border-orangeDK'
          } shadow-shadowDK mb-8 flex items-center justify-between rounded-md p-4 pr-7`}
        >
          <div>
            {tenantFile?.file_is_complete ? (
              <>
                <h2 className="text-greenDK mb-2 text-lg font-medium">
                  Votre dossier locatif est désormais complet
                </h2>
                <p>
                  Vous pouvez suivre l'avancée de vos candidatures ou postuler à
                  d'autres logements qui vous intéressent sur la plateforme.
                </p>
              </>
            ) : (
              <>
                {/* TODO: */}
                <h2 className="text-orangeDK text-lg font-medium">
                  Vos candidatures seront présentées après validation de votre
                  dossier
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
              <Link
                href="/user/tenant/applications"
                className="bg-greenDK mt-5 rounded-full px-4 py-2 text-white"
              >
                Rechercher un logement
              </Link>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <h3 className="text-greenDK text-2xl">Mes informations générales</h3>
          <div className="shadow-shadowDK space-y-5 rounded-[8px] p-10">
            <div className="flex items-center justify-between sm:w-1/2">
              <div className="space-y-5">
                <p className="text-grayDK">Composition de la location</p>
                <p className="text-grayDK">Emménagement souhaité</p>
                <p className="text-grayDK">Durée souhaitée</p>
              </div>
              <div className="space-y-5">
                <p className="">
                  {tenantFile?.rental_composition
                    ? tenantFile?.rental_composition
                    : 'À compléter'}
                </p>
                <p className="">
                  {tenantFile?.prefered_move_in_timescope
                    ? tenantFile?.prefered_move_in_timescope
                    : 'À compléter'}
                </p>
                <p className="">
                  {tenantFile?.prefered_rental_duration
                    ? tenantFile?.prefered_rental_duration
                    : 'À compléter'}
                </p>
              </div>
            </div>
            <div>
              <Link
                href="/user/tenant/informations-generales"
                className="bg-greenDK mt-5 rounded-full px-4 py-2 text-white"
              >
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
                  className="border-grayDK mb-10 grid gap-10 border-b  border-dashed pb-10 sm:grid-cols-3"
                >
                  <DossierLocatifCard
                    key={tenant.tenant_id}
                    applicant={tenant}
                    displayDeleteApplicantModal={() =>
                      setDeleteApplicant({
                        displayModal: true,
                        applicantType: 'tenant',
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
                              applicantType: 'guarantor',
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
                      text={
                        deleteApplicant.applicantType === 'tenant'
                          ? 'ce locataire'
                          : 'ce garant'
                      }
                      handleDelete={handleDeleteApplicant}
                    />
                  )}
                  <Link
                    href={{
                      pathname: '/user/tenant/applicants/new',
                      query: { guarantor: true, tenant_id: tenant.tenant_id },
                    }}
                    className="flex h-full w-full grow items-center justify-center rounded-[8px] border border-dashed p-5"
                  >
                    <div className="flex h-full items-center space-x-1">
                      <PlusCircleIcon
                        className="text-grayDK h-10 w-10"
                        aria-hidden="true"
                      />
                      <p className="text-grayDK">Ajouter un garant</p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          <Link
            href={{
              pathname: '/user/tenant/applicants/new',
              query: {
                guarantor: false,
                tenant_file_id: tenantFile?.tenant_file_id,
              },
            }}
            className="flex items-center space-x-1"
          >
            <PlusCircleIcon
              className="text-greenDK h-10 w-10"
              aria-hidden="true"
            />
            <p className="">Ajouter un locataire</p>
          </Link>
        </div>
      </div>
    </>
  );
};
