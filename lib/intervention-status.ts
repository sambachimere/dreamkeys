import { InterventionWithAllRelations } from "@/services/client/intervention-service";

export type InterventionTone = "emerald" | "amber" | "blue" | "red" | "slate";

export type InterventionStatusInfo = {
  code:
    | "REVIEW_PENDING"
    | "REVIEW_REJECTED"
    | "QUOTATION_PENDING"
    | "QUOTATION_INVALID"
    | "OWNER_VALIDATION_PENDING"
    | "OWNER_VALIDATION_REFUSED"
    | "SCHEDULING"
    | "IN_PROGRESS"
    | "CANCELLED"
    | "BILLING"
    | "BILL_REFUSED"
    | "PAYMENT_PENDING"
    | "PAYMENT_REFUSED"
    | "COMPLETED";
  label: string;
  shortLabel: string;
  tone: InterventionTone;
  step: 1 | 2 | 3 | 4;
  isClosed: boolean;
};

/**
 * Single source of truth for intervention workflow state across Owner, Tenant, and Admin portals.
 */
export function getInterventionStatusInfo(
  intervention?: Partial<InterventionWithAllRelations> | null,
): InterventionStatusInfo {
  if (!intervention) {
    return {
      code: "REVIEW_PENDING",
      label: "Traitement par votre gestionnaire",
      shortLabel: "En analyse",
      tone: "blue",
      step: 1,
      isClosed: false,
    };
  }

  // Already paid or completed
  if (intervention.payment_status === true) {
    return {
      code: "COMPLETED",
      label: "Clôturée · Paiement effectué",
      shortLabel: "Clôturée",
      tone: "emerald",
      step: 4,
      isClosed: true,
    };
  }

  // Step 1: Agency review
  if (intervention.review_status === null || intervention.review_status === undefined) {
    return {
      code: "REVIEW_PENDING",
      label: "Traitement par votre gestionnaire",
      shortLabel: "En analyse",
      tone: "blue",
      step: 1,
      isClosed: false,
    };
  }
  if (intervention.review_status === false) {
    return {
      code: "REVIEW_REJECTED",
      label: "Demande refusée par le gestionnaire",
      shortLabel: "Refusée",
      tone: "red",
      step: 1,
      isClosed: true,
    };
  }

  // Step 2: Quotation & owner validation
  if (intervention.quotation_status === null || intervention.quotation_status === undefined) {
    return {
      code: "QUOTATION_PENDING",
      label: "En attente du devis artisan",
      shortLabel: "Devis en attente",
      tone: "amber",
      step: 2,
      isClosed: false,
    };
  }
  if (intervention.quotation_status === false) {
    return {
      code: "QUOTATION_INVALID",
      label: "Devis refusé — nouveau devis demandé",
      shortLabel: "Devis invalide",
      tone: "red",
      step: 2,
      isClosed: false,
    };
  }
  if (intervention.quotation_owner_validation === null || intervention.quotation_owner_validation === undefined) {
    return {
      code: "OWNER_VALIDATION_PENDING",
      label: "Devis en attente de validation propriétaire",
      shortLabel: "Devis à valider",
      tone: "amber",
      step: 2,
      isClosed: false,
    };
  }
  if (intervention.quotation_owner_validation === false) {
    return {
      code: "OWNER_VALIDATION_REFUSED",
      label: "Devis refusé par le propriétaire",
      shortLabel: "Devis refusé",
      tone: "red",
      step: 2,
      isClosed: false,
    };
  }

  // Step 3: Scheduling & execution
  if (!intervention.intervention_datetime) {
    return {
      code: "SCHEDULING",
      label: "En cours de planification avec le locataire",
      shortLabel: "À planifier",
      tone: "blue",
      step: 3,
      isClosed: false,
    };
  }
  if (intervention.intervention_status === null || intervention.intervention_status === undefined) {
    return {
      code: "IN_PROGRESS",
      label: "Intervention programmée",
      shortLabel: "Programmée",
      tone: "blue",
      step: 3,
      isClosed: false,
    };
  }
  if (intervention.intervention_status === false) {
    return {
      code: "CANCELLED",
      label: "Intervention annulée",
      shortLabel: "Annulée",
      tone: "red",
      step: 3,
      isClosed: true,
    };
  }

  // Step 4: Billing & payment
  if (!intervention.intervention_bill_path) {
    return {
      code: "BILLING",
      label: "Rédaction de la facture",
      shortLabel: "Facturation",
      tone: "amber",
      step: 4,
      isClosed: false,
    };
  }
  if (intervention.intervention_bill_status === false) {
    return {
      code: "BILL_REFUSED",
      label: "Facture contestée par le propriétaire",
      shortLabel: "Facture contestée",
      tone: "red",
      step: 4,
      isClosed: false,
    };
  }
  if (intervention.payment_status === false) {
    return {
      code: "PAYMENT_REFUSED",
      label: "Paiement refusé",
      shortLabel: "Paiement refusé",
      tone: "red",
      step: 4,
      isClosed: false,
    };
  }

  return {
    code: "PAYMENT_PENDING",
    label: "En attente de règlement",
    shortLabel: "À régler",
    tone: "amber",
    step: 4,
    isClosed: false,
  };
}

export function getToneBadgeClasses(tone: InterventionTone): string {
  switch (tone) {
    case "emerald":
      return "bg-emerald-50 text-emerald-700";
    case "amber":
      return "bg-amber-50 text-amber-700";
    case "blue":
      return "bg-sky-50 text-sky-700";
    case "red":
      return "bg-red-50 text-red-700";
    case "slate":
    default:
      return "bg-slate-100 text-slate-700";
  }
}
