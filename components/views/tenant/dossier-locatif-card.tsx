"use client";

import Link from "next/link";
import { CheckCircle2, Clock, AlertCircle, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TenantTypes } from "@/types/database/tenant/tenant-types";
import { GuarantorTypes } from "@/types/database/guarantor/guarantor-types";

const PRO_SITUATIONS: Record<string, string> = {
  CDI: "Salarié en CDI",
  CDD: "Salarié en CDD",
  STUDENT: "Étudiant",
  FREELANCE: "Indépendant",
  RETIRED: "Retraité",
  PUBLIC_SERVANT: "Fonctionnaire",
  BUSINESS_OWNER: "Chef d'entreprise",
  UNEMPLOYED: "En recherche d'emploi",
  OTHER: "Autre",
};

type Props = {
  applicant: any;
  isGuarantor?: boolean;
  displayDeleteApplicantModal: () => void;
};

function DocCheckRow({ label, status, medias }: { label: string; status: boolean | null; medias: any }) {
  const hasFiles = Array.isArray(medias) ? medias.length > 0 : Boolean(medias);
  const state =
    status === true
      ? { icon: CheckCircle2, cls: "text-emerald-600", text: "Validé" }
      : status === false
        ? { icon: AlertCircle, cls: "text-red-600", text: "À corriger" }
        : hasFiles
          ? { icon: Clock, cls: "text-amber-600", text: "En vérification" }
          : { icon: AlertCircle, cls: "text-slate-400", text: "Manquant" };
  const Icon = state.icon;

  return (
    <li className="flex items-center justify-between gap-2 text-xs">
      <span className="truncate text-slate-600">{label}</span>
      <span className={`inline-flex shrink-0 items-center gap-1 font-medium ${state.cls}`}>
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{state.text}</span>
      </span>
    </li>
  );
}

export function DossierLocatifCard({ applicant, isGuarantor = false, displayDeleteApplicantModal }: Props) {
  const displayName = !isGuarantor
    ? applicant.tenant_type === TenantTypes.PERSON
      ? `${applicant?.firstname || ""} ${applicant?.lastname || ""}`.trim()
      : applicant?.company_name || "Société"
    : applicant.guarantor_type === GuarantorTypes.PERSON
      ? `${applicant?.firstname || ""} ${applicant?.lastname || ""}`.trim()
      : applicant.guarantor_type === GuarantorTypes.COMPANY
        ? applicant?.company_name || "Société"
        : applicant?.thirdparty_name || "Garant institutionnel";

  const proLabel =
    (!isGuarantor && applicant.tenant_type !== TenantTypes.PERSON) ||
    (isGuarantor && applicant.guarantor_type !== GuarantorTypes.PERSON)
      ? applicant.guarantor_type === GuarantorTypes.PRIVATE
        ? "Organisme garant"
        : "Société"
      : (applicant.professional_situation && PRO_SITUATIONS[applicant.professional_situation]) ||
        applicant.professional_situation ||
        "";

  const isPerson = isGuarantor
    ? applicant.guarantor_type === GuarantorTypes.PERSON
    : applicant.tenant_type === TenantTypes.PERSON;
  const isPrivateGuarantor = isGuarantor && applicant.guarantor_type === GuarantorTypes.PRIVATE;

  const isComplete = Boolean(applicant.file_is_complete);
  const editHref = {
    pathname: `/user/tenant/applicants/${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`,
    query: { guarantor: isGuarantor },
  };

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-surface">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                {isGuarantor ? "Garant" : "Locataire"}
              </span>
              <span
                className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium ${
                  isComplete ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                }`}
              >
                {isComplete ? "Complet" : "À compléter"}
              </span>
            </div>
            <h3 className="mt-2 truncate text-base font-semibold text-darkBlueDK">{displayName || "Profil"}</h3>
            {proLabel ? <p className="text-xs text-slate-500">{proLabel}</p> : null}
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <Link
              href={editHref}
              aria-label={`Modifier ${displayName}`}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-darkBlueDK"
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={displayDeleteApplicantModal}
              aria-label={`Supprimer ${displayName}`}
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul className="space-y-2 border-t border-slate-100 pt-3.5">
          {isPerson ? (
            <>
              <DocCheckRow
                label="Pièce d'identité"
                status={applicant.identity_card_status}
                medias={applicant.identity_card_medias}
              />
              <DocCheckRow
                label="Justificatif de domicile"
                status={applicant.proof_of_residence_status}
                medias={applicant.proof_of_residence_medias}
              />
              <DocCheckRow
                label="Justificatif d'activité"
                status={applicant.work_certificate_status}
                medias={applicant.work_certificate_medias}
              />
              <DocCheckRow
                label="Justificatif de revenus"
                status={applicant.proof_of_income_status}
                medias={applicant.proof_of_income_medias}
              />
              <DocCheckRow
                label="Avis d'imposition"
                status={applicant.tax_notice_status}
                medias={applicant.tax_notice_medias}
              />
            </>
          ) : isPrivateGuarantor ? (
            <DocCheckRow
              label="Certificat de garantie"
              status={applicant.warranty_certificate_status}
              medias={applicant.warranty_certificate_medias}
            />
          ) : (
            <>
              <DocCheckRow
                label="Pièce d'identité représentant"
                status={applicant.identity_card_status}
                medias={applicant.identity_card_medias}
              />
              <DocCheckRow
                label="Kbis & bilan"
                status={applicant.other_document_status}
                medias={applicant.other_document_medias}
              />
            </>
          )}
        </ul>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <Button
          asChild
          size="sm"
          variant={isComplete ? "outline" : "default"}
          className={
            isComplete
              ? "h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
              : "h-9 w-full rounded-lg bg-darkBlueDK text-xs font-medium text-white hover:bg-darkBlueDK/90"
          }
        >
          <Link href={editHref}>{isComplete ? "Modifier le dossier" : "Compléter la fiche"}</Link>
        </Button>
      </div>
    </article>
  );
}
