"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { TenantApplicationSteps } from "@/components/UI/TenantApplicationSteps";
import { CheckIcon, PlusCircleIcon } from "@heroicons/react/24/solid";
import { AdminDossierLocatifCard } from "@/app/(admin)/components/admin-dossier-locatif-card";
import { useUser } from "@supabase/auth-helpers-react";
import { TenantFiles, getTenantFileById, getTenantFilesByUserId, updateTenantFile } from "@/services/client/tenant-files-service";
import { Tenants, deleteTenantById, getTenantsByTenantFileId } from "@/services/client/tenant-service";
import { Guarantors, deleteGuarantorById, getGuarantorsByTenantFileId } from "@/services/client/guarantor-service";
import { DeleteModal } from "@/components/UI/Modal/DeleteModal";
import { trimTenantFile } from "@/lib/TenantFileUtils";
import { RentalCompositions } from "@/types/database/TenantFile/RentalCompositions";
import { useToast } from "@/components/UI/use-toast";

export const AdminTenantApplicantsPage = ({ session, params, tenantFile, tenants }) => {
  const router = useRouter();
  const { toast } = useToast();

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
    } else if (deleteApplicant.applicantType === "guarantor") {
      await deleteGuarantorById({ guarantorId: deleteApplicant.applicantId });
    }

    router.refresh();

    setDeleteApplicant({ ...deleteApplicant, displayModal: false });
  }

  function displayRentalComposition() {
    if (tenantFile?.rental_composition === RentalCompositions.FAMILY) {
      return (
        <p>
          {tenantFile?.rental_composition}, {tenantFile?.number_of_adults} adultes, {tenantFile?.number_of_children} enfants
        </p>
      );
    } else if (tenantFile?.rental_composition === RentalCompositions.APARTMENT_SHARING) {
      return (
        <p>
          {tenantFile?.rental_composition}, {tenantFile?.number_of_roommates} colocataires
        </p>
      );
    } else {
      return <p>{tenantFile?.rental_composition}</p>;
    }
  }

  async function validateTenantFile() {
    const _tenantFile = {
      ...trimTenantFile(tenantFile),
      file_is_complete: true,
    };

    try {
      await updateTenantFile({
        tenantFile: _tenantFile,
      });

      router.refresh();

      toast({
        title: "Dossier locatif validé",
        description: "Le dossier locatif a bien été validé",
      });
    } catch (error) {
      console.log("validateTenantFile error: ", error);

      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la validation du dossier locatif",
      });
    }
  }

  return (
    <>
      <div className="sm:m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Dossier locatif</h1>

        {tenantFile?.file_is_complete ? (
          <div className="flex items-center gap-2 border border-greenDK py-2 px-10 w-fit">
            <p className="text-greenDK text-xl">Dossier locatif validé</p>
            <CheckIcon className="w-6 text-greenDK" />
          </div>
        ) : (
          <button className="w-fit bg-greenDK text-white text-xl rounded-md py-2 px-10" onClick={() => validateTenantFile()}>
            Valider le dossier
          </button>
        )}
        <div className="space-y-5">
          <h3 className="text-greenDK text-2xl">Informations générales</h3>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Qui</TableHead>
                <TableHead>Quand</TableHead>
                <TableHead>Combien de temps</TableHead>
                <TableHead>Ville précédente</TableHead>
                <TableHead>Précédent bailleur</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="font-semibold">
                <TableCell>{displayRentalComposition()}</TableCell>
                <TableCell>{tenantFile?.prefered_move_in_timescope}</TableCell>
                <TableCell>{tenantFile?.prefered_rental_duration}</TableCell>
                <TableCell>{tenantFile?.previous_city}</TableCell>
                <TableCell>
                  {tenantFile?.previous_lessor_type}, {tenantFile?.previous_lessor_firstname}{" "}
                  {tenantFile?.previous_lessor_lastname}, {tenantFile?.previous_lessor_email},{" "}
                  {tenantFile?.previous_lessor_phone_number}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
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
                  <AdminDossierLocatifCard
                    key={tenant.tenant_id}
                    applicant={tenant}
                    displayDeleteApplicantModal={() =>
                      setDeleteApplicant({ displayModal: true, applicantType: "tenant", applicantId: tenant.tenant_id })
                    }
                  />
                  {tenant?.guarantors?.map(
                    (guarantor) =>
                      guarantor.tenant_id === tenant.tenant_id && (
                        <AdminDossierLocatifCard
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
