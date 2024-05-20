"use client";

import { useState } from "react";
import Link from "next/link";

import { ClockIcon, CheckCircleIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";

import { cn } from "@/lib/utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, calculateAge } from "@/lib/utils";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { ConfirmationModal } from "@/components/ui/custom/modals/confirmation-modal";
import { updateApplicationStatus } from "@/services/client/application-service";
import { getPropertyBySlug, updateProperties } from "@/services/client/properties-service";
import { toast } from "@/components/ui/use-toast";
import { useRouter, useParams } from "next/navigation";

export function Application({ userId, application, applicationsByProperty }) {
  const router = useRouter();
  const params = useParams();
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  function displayApplicationStatus(status) {
    if (status === ApplicationStatuses.PENDING) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-blue-500 px-2 py-2 text-blue-500">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    } else if (status === ApplicationStatuses.VALIDATED) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-greenDK px-2 py-2 text-greenDK">
          <CheckCircleIcon className="h-6" />
          <p>Acceptée</p>
        </div>
      );
    } else if (status === ApplicationStatuses.REFUSED) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
          <ExclamationCircleIcon className="h-6" />
          <p>Refusée</p>
        </div>
      );
    }
  }

  async function acceptApplication() {
    try {
      await updateApplicationStatus({
        applicationId: application.application_id,
        status: ApplicationStatuses.VALIDATED,
      });

      await fetchAndUpdatePropertyRentedStatus(true);

      for (const a of applicationsByProperty) {
        if (a.application_id !== application.application_id) {
          await updateApplicationStatus({ applicationId: a.application_id, status: ApplicationStatuses.REFUSED });
        }
      }

      setShowConfirmModal(false);

      toast({
        title: "Candidature acceptée",
        description: "La candidature a été acceptée avec succès",
      });

      router.refresh();
    } catch (error) {
      console.error(error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'acceptation de la candidature",
        variant: "orange",
      });
      throw new Error("Could not update application");
    }
  }

  async function fetchAndUpdatePropertyRentedStatus(isRented) {
    try {
      const property = await getPropertyBySlug(params.slug as string);
      await updateProperties({
        userId: userId,
        property: { ...property, is_rented: isRented },
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la mise à jour du logement",
        variant: "orange",
      });
      throw new Error("Could not update property");
    }
  }

  const applicationIsAccepted = application?.application_status === ApplicationStatuses.VALIDATED;
  const applicationIsRefused = application?.application_status === ApplicationStatuses.REFUSED;

  return (
    <div className={cn("flex flex-col gap-4 border-t pt-4")}>
      <div className="flex items-center gap-3">
        <p className="text-lg font-semibold">Statut de la candidature:</p>
        {displayApplicationStatus(application?.application_status)}
      </div>

      {application?.application_status === ApplicationStatuses.REFUSED ? null : (
        <div
          className={cn(
            "flex flex-col items-center justify-center gap-2 rounded-md border-l-8 border-greenDK p-4 shadow-shadowDK",
          )}
        >
          <h2 className="text-2xl text-greenDK">
            {applicationIsAccepted ? "Cette candidature a été acceptée" : "Souhaitez-vous valider ce dossier ?"}
          </h2>
          <p>
            {applicationIsAccepted
              ? "L'emménagement est prévu le "
              : "Ce dossier nécessite une approbation de votre part pour permettre un emménagement souhaité le"}{" "}
            {formatDate(application?.application_rental_start_date)}
          </p>
          {applicationIsAccepted ? (
            <Link
              href={`/user/owner/properties/${application?.property_id}`}
              className="rounded-full bg-greenDK px-6 py-2 text-xl text-white"
            >
              Voir le logement
            </Link>
          ) : (
            <button
              className="rounded-full bg-greenDK px-6 py-2 text-xl text-white"
              onClick={() => setShowConfirmModal(true)}
            >
              Valider ce dossier pour un emménagement souhaité le{" "}
              {formatDate(application?.application_rental_start_date)}
            </button>
          )}
        </div>
      )}

      <div className="flex justify-between gap-4">
        <div className="flex w-full flex-col gap-2 rounded-md p-4 shadow-shadowDK">
          <p className="text-greenDK">Locataires</p>
          <Table className="border">
            <TableHeader>
              <TableRow className="bg-grayDK/10">
                <TableHead>Nom</TableHead>
                <TableHead>Âge</TableHead>
                <TableHead>Revenu</TableHead>
                <TableHead>Emploi</TableHead>
                <TableHead>Depuis le</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {application?.tenants
                .filter((tenant) => tenant !== null)
                .map((tenant) => (
                  <TableRow key={tenant.firstname}>
                    <TableCell className="font-medium">{tenant.firstname}</TableCell>
                    <TableCell className="font-medium">{calculateAge(tenant.date_of_birth)}</TableCell>
                    <TableCell className="font-medium">{tenant.salary}€</TableCell>
                    <TableCell className="font-medium">{tenant.professional_situation}</TableCell>
                    <TableCell className="font-medium">{formatDate(tenant.job_start_date)}</TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
        <div className="flex w-full flex-col gap-2 rounded-md p-4 shadow-shadowDK">
          <p className="text-greenDK">Garants</p>
          <Table className="border">
            <TableHeader>
              <TableRow className="bg-grayDK/10">
                <TableHead>Nom</TableHead>
                <TableHead>Âge</TableHead>
                <TableHead>Revenu</TableHead>
                <TableHead>Emploi</TableHead>
                <TableHead>Depuis le</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {application?.guarantors
                .filter((guarantor) => guarantor !== null)
                .map((guarantor) => (
                  <TableRow key={guarantor.firstname}>
                    <TableCell className="font-medium">{guarantor.firstname}</TableCell>
                    <TableCell className="font-medium">{calculateAge(guarantor.date_of_birth)}</TableCell>
                    <TableCell className="font-medium">{guarantor.salary}€</TableCell>
                    <TableCell className="font-medium">{guarantor.professional_situation}</TableCell>
                    <TableCell className="font-medium">{formatDate(guarantor.job_start_date)}</TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
      </div>
      <ConfirmationModal
        text={"Etes-vous sûr de vouloir accepter cette candidature ?"}
        description="Attention, cette action est irréversible. Toutes les autres candidatures seront automatiquement refusées."
        openModal={showConfirmModal}
        setOpenModal={setShowConfirmModal}
        handleConfirm={acceptApplication}
      />
    </div>
  );
}
