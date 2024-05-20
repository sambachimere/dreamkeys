"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { CheckIcon } from "@heroicons/react/24/solid";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";
import { useToast } from "@/components/ui/use-toast";
import { AdminDossierLocatifCard } from "@/components/views/rental-files/admin/admin-dossier-locatif-card";

import { deleteTenantById } from "@/services/client/tenant-service";
import { deleteGuarantorById } from "@/services/client/guarantor-service";
import { updateTenantFile } from "@/services/client/tenant-files-service";
import { trimTenantFile } from "@/lib/tenant-file-utils";
import { RentalCompositions } from "@/types/database/tenant-file/rental-compositions";
import { useTranslation } from "react-i18next";

export const AdminTenantApplicantsPage = ({ tenantFile, tenants }) => {
  const router = useRouter();
  const { t } = useTranslation();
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

  function displayRentalComposition() {
    switch (tenantFile?.rental_composition) {
      case RentalCompositions.FAMILY:
        return (
          <p>
            {t("_RentalCompositions_" + tenantFile?.rental_composition)}, {tenantFile?.number_of_adults} adultes,{" "}
            {tenantFile?.number_of_children} enfants
          </p>
        );

      case RentalCompositions.APARTMENT_SHARING:
        return (
          <p>
            {t("_RentalCompositions_" + tenantFile?.rental_composition)}, {tenantFile?.number_of_roommates} colocataires
          </p>
        );

      default:
        return <p>{t("_RentalCompositions_" + tenantFile?.rental_composition)}</p>;
    }
  }

  return (
    <>
      <div className="space-y-10 sm:m-5">
        <h1 className="text-3xl font-semibold sm:text-5xl">Dossier locatif</h1>

        {tenantFile?.file_is_complete ? (
          <div className="flex w-fit items-center gap-2 border border-greenDK px-10 py-2">
            <p className="text-xl text-greenDK">Dossier locatif validé</p>
            <CheckIcon className="w-6 text-greenDK" />
          </div>
        ) : (
          <button
            className="w-fit rounded-md bg-greenDK px-10 py-2 text-xl text-white"
            onClick={() => validateTenantFile()}
          >
            Valider le dossier
          </button>
        )}
        <div className="space-y-5">
          <h3 className="text-2xl text-greenDK">Informations générales</h3>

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
                <TableCell>{t("_PreferedMoveInTimescopes_" + tenantFile?.prefered_move_in_timescope)}</TableCell>
                <TableCell>{t("_PreferedRentalDurations_" + tenantFile?.prefered_rental_duration)}</TableCell>
                <TableCell>{tenantFile?.previous_city}</TableCell>
                <TableCell>
                  {[
                    tenantFile?.previous_lessor_type,
                    tenantFile?.previous_lessor_firstname,
                    tenantFile?.previous_lessor_lastname,
                    tenantFile?.previous_lessor_email,
                    tenantFile?.previous_lessor_phone_number,
                  ]
                    .filter((i) => Boolean(i))
                    .join(", ") || "N/A"}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
        <div className="space-y-5">
          <h3 className="text-2xl text-greenDK">Dossier locatif</h3>

          <div>
            {tenants?.map((tenant) => {
              return (
                <div
                  key={tenant.tenant_id}
                  className="mb-10 grid gap-10 border-b border-dashed  border-grayDK pb-10 sm:grid-cols-3"
                >
                  <AdminDossierLocatifCard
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
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
