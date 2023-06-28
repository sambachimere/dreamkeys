import { ReactElement, use, useEffect, useState } from "react";
import type { NextPage } from "next";
import Link from "next/link";

import { AuthGuard } from "@/layouts/AuthGuard";
import { TenantApplicationSteps } from "@/components/UI/TenantApplicationSteps";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { DossierLocatifCard } from "@/components/UI/DossierLocatifCard";
import { useSession } from "@supabase/auth-helpers-react";
import { useTenantFilesStore } from "@/stores/TenantFilesStore";
import { TenantFiles, getTenantFilesByUserId, updateTenantFile } from "@/services/TenantFilesService";
import { Tenants, deleteTenantById, getTenantsByTenantFileId } from "@/services/TenantService";
import { Guarantors, deleteGuarantorById, getGuarantorsByTenantFileId } from "@/services/GuarantorService";
import { te } from "date-fns/locale";
import { DeleteModal } from "@/components/UI/Modal/DeleteModal";
import { set } from "date-fns";
import { trimTenantFile } from "@/utils/TenantFileUtils";
import TenantBaseLayout from "@/components/UI/TenantBaseLayout";
import { NextPageWithLayout } from "@/pages/_app";

const UserTenantApplicantsPage: NextPageWithLayout = () => {
  //* START : Joel's previous work / TODO
  // const [userTenantFiles, fetchUserTenantFiles] = useTenantFilesStore((state) => [
  //   state.userTenantFiles,
  //   state.fetchUserTenantFiles,
  // ]);

  // useEffect(() => {
  //   if (!session?.user?.id) {
  //     return;
  //   }

  //   fetchUserTenantFiles(session.user.id);
  // }, [session?.user?.id]);
  //* END : Joel's previous work

  const session = useSession();
  const [tenantFile, setTenantFile] = useState<TenantFiles["Row"]>();
  const [tenants, setTenants] = useState<Tenants["Row"][]>([]);
  const [guarantors, setGuarantors] = useState<(Guarantors["Row"] & { tenants: Tenants["Row"] })[]>([]);
  const [deleteApplicant, setDeleteApplicant] = useState({
    displayModal: false,
    applicantType: "",
    applicantId: "",
  });
  const [tenantFileIsComplete, setTenantFileIsComplete] = useState(null);

  useEffect(() => {
    if (!session?.user?.id) {
      console.log("No active session");
      return;
    }

    getTenantFiles();
  }, [session]);

  useEffect(() => {
    if (!tenantFile?.tenant_file_id) {
      return;
    }

    console.log("tenantFile", tenantFile);

    getTenants();
    getGuarantors();
    handleTenantFileStatus();
  }, [tenantFile]);

  useEffect(() => {
    const updateData = async () => {
      try {
        const _tenantFile = {
          ...trimTenantFile(tenantFile),
          file_is_complete: tenantFileIsComplete,
        };

        await updateTenantFile({
          tenantFile: _tenantFile,
        });

        getTenantFiles();
      } catch (error) {
        console.log("handleSubmit error: ", error);
      }
    };
    updateData();
  }, [tenantFileIsComplete]);

  async function getTenantFiles() {
    const tenantFiles = await getTenantFilesByUserId({
      userId: session?.user.id,
    });

    console.log("tenantFiles", tenantFiles[0]);
    setTenantFile(tenantFiles[0]);
  }

  async function getTenants() {
    const tenants = await getTenantsByTenantFileId({ tenantFileId: tenantFile?.tenant_file_id as number });

    console.log("tenants", tenants);
    setTenants(tenants);
  }

  async function getGuarantors() {
    const guarantors = await getGuarantorsByTenantFileId({ tenantFileId: tenantFile?.tenant_file_id as number });

    console.log("guarantors", guarantors);
    setGuarantors(guarantors);
  }

  async function handleDeleteApplicant() {
    if (!deleteApplicant.applicantId || !deleteApplicant.applicantType) {
      return;
    }
    if (deleteApplicant.applicantType === "tenant") {
      await deleteTenantById({ tenantId: deleteApplicant.applicantId });
      getTenants();
    } else if (deleteApplicant.applicantType === "guarantor") {
      await deleteGuarantorById({ guarantorId: deleteApplicant.applicantId });
      getGuarantors();
    }

    setDeleteApplicant({ ...deleteApplicant, displayModal: false });
  }

  function handleTenantFileStatus() {
    let _tenantFileIsComplete = false;
    let _tenantsFilesAreComplete = false;
    let _guarantorsFilesAreComplete = false;

    for (let i = 0; i < tenants.length; i++) {
      if (tenants[i].file_is_complete) {
        _tenantsFilesAreComplete = true;
      } else {
        _tenantsFilesAreComplete = false;
        break;
      }
    }
    for (let i = 0; i < guarantors.length; i++) {
      if (guarantors[i].file_is_complete) {
        _guarantorsFilesAreComplete = true;
      } else {
        _guarantorsFilesAreComplete = false;
        break;
      }
    }

    if (_tenantsFilesAreComplete && _guarantorsFilesAreComplete) {
      _tenantFileIsComplete = true;
    }

    setTenantFileIsComplete(_tenantFileIsComplete);
  }

  return (
    <AuthGuard>
      <div className="sm:m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Dossier locatif</h1>

        <TenantApplicationSteps />

        <div
          className={`border-l-8 ${
            tenantFileIsComplete ? "border-greenDK" : "border-orangeDK"
          } rounded-md shadow-shadowDK mb-8 p-4 pr-7 flex items-center justify-between`}
        >
          <div>
            {tenantFileIsComplete ? (
              <>
                <h2 className="text-lg font-medium text-greenDK mb-2">Votre dossier locatif est désormais complet</h2>
                <p>
                  Vous pouvez suivre l'avancée de vos candidatures ou postuler à d'autres logements qui vous intéressent sur la
                  plateforme.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-lg font-medium text-orangeDK mb-2">Veuillez compléter votre dossier locatif</h2>
                <p>Il vous reste à compléter les documents des personnes suivantes :</p>
              </>
            )}
            <ul className="text-orangeDK list-disc pl-10">
              {tenants?.map((tenant) => {
                return (
                  <div>
                    {!tenant.file_is_complete && (
                      <li key={tenant.tenant_id}>
                        <Link
                          href={{
                            pathname: "/user/tenant/applicants/[applicantId]",
                            query: { applicantId: tenant.tenant_id, guarantor: false },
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
                                pathname: "/user/tenant/applicants/[applicantId]",
                                query: { applicantId: guarantor.guarantor_id, guarantor: true },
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
            </ul>
          </div>
          {tenantFileIsComplete && (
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
                <p className="">{tenantFile?.rental_composition}</p>
                <p className="">{tenantFile?.prefered_move_in_timescope}</p>
                <p className="">{tenantFile?.prefered_rental_duration}</p>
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
                  {guarantors?.map(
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
                      onXMarkIconClick={() => {
                        setDeleteApplicant({ ...deleteApplicant, displayModal: false });
                      }}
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
    </AuthGuard>
  );
};

UserTenantApplicantsPage.getLayout = function getLayout(page: ReactElement) {
  return <TenantBaseLayout>{page}</TenantBaseLayout>;
};

export default UserTenantApplicantsPage;
