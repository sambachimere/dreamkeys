"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TenantApplicationSteps } from "@/components/views/tenant/tenant-application-steps";
import { DossierLocatifCard } from "@/components/views/tenant/dossier-locatif-card";
import { deleteTenantById } from "@/services/client/tenant-service";
import { deleteGuarantorById } from "@/services/client/guarantor-service";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";

const RENTAL_COMPOSITIONS: Record<string, string> = {
  SINGLE_TENANT: "Locataire seul",
  COUPLE: "En couple",
  FLATSHARE: "Colocation",
  FAMILY: "En famille",
};

const MOVE_IN_SCOPES: Record<string, string> = {
  NOW: "Dès que possible",
  LESS_THAN_A_MONTH: "Dans moins d'un mois",
  ONE_TO_THREE_MONTHS: "Dans 1 à 3 mois",
  MORE_THAN_THREE_MONTHS: "Dans plus de 3 mois",
  ONE_TO_TWO_WEEKS: "D'ici 1 à 2 semaines",
};

const RENTAL_DURATIONS: Record<string, string> = {
  LESS_THAN_A_YEAR: "Moins d'un an",
  ONE_TO_TWO_YEARS: "1 à 2 ans",
  TWO_TO_THREE_YEARS: "2 à 3 ans",
  MORE_THAN_THREE_YEARS: "Plus de 3 ans",
  UNDETERMINED: "Indéterminée",
};

export const TenantApplicantsPage = ({ tenantFile, tenants = [] }: { session?: any; tenantFile: any; tenants: any[] }) => {
  const router = useRouter();
  const [deleteApplicant, setDeleteApplicant] = useState({
    displayModal: false,
    applicantType: "",
    applicantId: "",
  });

  async function handleDeleteApplicant() {
    if (!deleteApplicant.applicantId || !deleteApplicant.applicantType) return;
    if (deleteApplicant.applicantType === "tenant") {
      await deleteTenantById({ tenantId: deleteApplicant.applicantId });
    } else if (deleteApplicant.applicantType === "guarantor") {
      await deleteGuarantorById({ guarantorId: deleteApplicant.applicantId });
    }
    router.refresh();
    setDeleteApplicant({ ...deleteApplicant, displayModal: false });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Dossier locatif</h1>
          <p className="text-sm text-slate-500">
            Centralisez vos informations et justificatifs une seule fois pour candidater en un clic.
          </p>
        </div>

        <Button
          asChild
          className="h-9 w-fit rounded-lg bg-darkBlueDK px-4 text-sm font-medium text-white hover:bg-darkBlueDK/90"
        >
          <Link href="/appartements" className="inline-flex items-center gap-1.5">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Rechercher un logement</span>
          </Link>
        </Button>
      </header>

      <TenantApplicationSteps />

      {/* Status banner */}
      <div
        className={`flex flex-col justify-between gap-4 rounded-xl border bg-white p-5 shadow-surface sm:flex-row sm:items-center ${
          tenantFile?.file_is_complete ? "border-emerald-200/90" : "border-amber-200/90"
        }`}
      >
        <div className="space-y-1">
          <p className={`text-sm font-semibold ${tenantFile?.file_is_complete ? "text-emerald-700" : "text-amber-700"}`}>
            {tenantFile?.file_is_complete
              ? "Votre dossier locatif est complet et vérifié"
              : "Votre dossier doit être complété avant transmission aux propriétaires"}
          </p>
          <p className="text-xs text-slate-500">
            {tenantFile?.file_is_complete
              ? "Vous pouvez suivre l'avancée de vos candidatures ou postuler directement à d'autres logements."
              : "Complétez chaque fiche locataire et garant ci-dessous pour activer la candidature en un clic."}
          </p>
        </div>
        {tenantFile?.file_is_complete ? (
          <Button
            asChild
            size="sm"
            variant="outline"
            className="h-9 shrink-0 rounded-lg border-slate-200 bg-white px-4 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
          >
            <Link href="/user/tenant/applications">Voir mes candidatures</Link>
          </Button>
        ) : null}
      </div>

      {/* General search criteria */}
      <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h2 className="text-base font-semibold text-darkBlueDK">Critères de recherche</h2>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="h-8 rounded-lg border-slate-200 bg-white px-3 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
          >
            <Link href="/user/tenant/informations-generales">Modifier</Link>
          </Button>
        </div>

        <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-slate-500">Composition du foyer</dt>
            <dd className="mt-0.5 font-medium text-darkBlueDK">
              {(tenantFile?.rental_composition && RENTAL_COMPOSITIONS[tenantFile.rental_composition]) || "À compléter"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Emménagement souhaité</dt>
            <dd className="mt-0.5 font-medium text-darkBlueDK">
              {(tenantFile?.prefered_move_in_timescope && MOVE_IN_SCOPES[tenantFile.prefered_move_in_timescope]) ||
                "À compléter"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Durée souhaitée</dt>
            <dd className="mt-0.5 font-medium text-darkBlueDK">
              {(tenantFile?.prefered_rental_duration && RENTAL_DURATIONS[tenantFile.prefered_rental_duration]) ||
                "À compléter"}
            </dd>
          </div>
        </dl>
      </section>

      {/* Applicants & Guarantors */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-darkBlueDK">Locataires et garants</h2>
          <Button
            asChild
            size="sm"
            variant="outline"
            className="h-8 rounded-lg border-slate-200 bg-white px-3 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
          >
            <Link
              href={{
                pathname: "/user/tenant/applicants/new",
                query: { guarantor: false, tenant_file_id: tenantFile?.tenant_file_id },
              }}
              className="inline-flex items-center gap-1.5"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ajouter un locataire</span>
            </Link>
          </Button>
        </div>

        <div className="space-y-6">
          {tenants?.map((tenant) => (
            <div
              key={tenant.tenant_id}
              className="grid grid-cols-1 gap-5 border-b border-slate-200/80 pb-6 last:border-b-0 sm:grid-cols-2 lg:grid-cols-3"
            >
              <DossierLocatifCard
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

              <Link
                href={{
                  pathname: "/user/tenant/applicants/new",
                  query: { guarantor: true, tenant_id: tenant.tenant_id },
                }}
                className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-white/60 p-6 text-slate-500 transition-colors hover:border-darkBlueDK hover:bg-white hover:text-darkBlueDK"
              >
                <Plus className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-medium">Ajouter un garant</span>
              </Link>
            </div>
          ))}
        </div>

        {deleteApplicant.displayModal ? (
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
        ) : null}
      </section>
    </div>
  );
};
