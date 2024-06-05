import { format } from "date-fns";
import Link from "next/link";

import {
  ArrowPathIcon,
  XMarkIcon,
  ClockIcon,
  WrenchScrewdriverIcon,
  PencilSquareIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import { IncidentTypes } from "@/types/database/incident-types";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";
import { cn, fromIncidentTypeToText } from "@/lib/utils";
import { getIncidentIconByType } from "@/lib/intervention-utils";
import { useTranslation } from "react-i18next";
import { Spinner } from "@/components/ui/custom/spinner/spinner";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";

import ProprietyCreationInProgress from "@/public/images/propriety-creation-in-progress.png";
import Image from "next/image";
import { useRouter } from "next/navigation";

type InterventionCardProps = {
  intervention: InterventionWithAllRelations | null;
  userType?: string;
  isInterventionDetailsPage?: boolean;
  href?: string;
};

export function InterventionCard({
  intervention,
  userType = "owner",
  isInterventionDetailsPage = false,
  href,
}: InterventionCardProps) {
  const router = useRouter();
  const property = intervention?.properties;
  const { t } = useTranslation();

  if (!intervention) {
    return (
      <div className="intervention-card flex items-center justify-center text-center">
        <Spinner loadingMessage="Incidents en cours de chargement..." />;
      </div>
    );
  }

  const _href = href ? href : `/user/${userType}/interventions/${intervention.intervention_id}`;
  return (
    <div onClick={() => router.push(_href)} className="cursor-pointer">
      <div
        className={cn(
          "intervention-card group items-center gap-4 space-y-4 py-4 md:grid md:space-y-0",
          isInterventionDetailsPage
            ? "border-y-[1px] py-4 md:grid-cols-[40fr_40fr_15fr] lg:p-4"
            : "rounded-xl bg-[#EEF4F4] p-4 md:grid-cols-[40fr_20fr_30fr_15fr]",
        )}
      >
        <div className="property-highlight flex h-full w-full items-center gap-4">
          {property?.property_photos?.[0] ? (
            <img
              src={propertiesServiceClient.getPropertyMediaSrc(property?.property_photos?.[0] as PropertyMedia)}
              alt={property?.address}
              className="h-16 w-16 min-w-16 rounded-xl object-cover"
            />
          ) : (
            <div className="flex aspect-square h-16 w-16 flex-col items-center gap-2 rounded-xl border bg-white p-1 text-center">
              <Image
                src={ProprietyCreationInProgress}
                alt="Image logement en cours de création"
                className="h-full w-full object-contain"
              />
            </div>
          )}
          <p className="text-sm md:text-base">{property?.address}</p>
        </div>

        <div className="flex items-center gap-4 text-sm md:text-base">
          <p className="text-nowrap font-semibold md:hidden">Nature de l'incident :</p>
          <div className="incident-type flex items-center gap-2">
            <div className="w-6">
              <IncidentIconByType incidentType={intervention.intervention_type as IncidentTypes} />
            </div>
            {/* {t(intervention.intervention_type)} */}
            {fromIncidentTypeToText(intervention.intervention_type as IncidentTypes)}
          </div>
        </div>

        {isInterventionDetailsPage ? null : (
          <div className="flex items-center gap-4 text-sm md:text-base">
            <p className="text-nowrap font-semibold md:hidden">Status :</p>
            <div className="incident-status">
              <ComputedStepLabelAndIcon intervention={intervention} />
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 text-sm md:gap-0 md:text-base">
          <p className="text-nowrap font-semibold md:hidden">Date de l'incident :</p>
          <div className="incident-date rounded-xl border border-black bg-white px-4 py-1 text-center">
            <p>{format(new Date(intervention.created_at), "dd/MM/yyyy")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IncidentIconByType(props: { incidentType: IncidentTypes }) {
  const _IncidentIcon = getIncidentIconByType({
    incidentType: props.incidentType,
  });

  return <_IncidentIcon className="h-full w-6" />;
}

function StepLabelAndIcon(params: { color: string; icon: () => JSX.Element; label: string }) {
  return (
    <div className={cn("grid grid-cols-[20px_1fr] items-center gap-2", params.color || "text-blue-600")}>
      <params.icon />
      <p className="font-semibold">{params.label}</p>
    </div>
  );
}

export function ComputedStepLabelAndIcon({ intervention }: { intervention?: InterventionWithAllRelations | null }) {
  const stepLabelAndIcon = {
    color: "text-blue-600",
    label: "Traitement par votre gestionaire",
    icon: () => <ArrowPathIcon className="w-5" />,
  };

  // Review Status
  if (intervention?.review_status === null) {
    stepLabelAndIcon.color = "text-blue-600";
    stepLabelAndIcon.label = "Traitement par votre gestionaire";
    stepLabelAndIcon.icon = () => <ArrowPathIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }
  if (intervention?.review_status === false) {
    stepLabelAndIcon.color = "text-red-600";
    stepLabelAndIcon.label = "Traitement rejecté par votre gestionaire";
    stepLabelAndIcon.icon = () => <XMarkIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }

  // Quotation Status
  if (intervention?.quotation_status === null) {
    stepLabelAndIcon.color = "text-yellow-600";
    stepLabelAndIcon.label = "En attente du devis de l'intervention";
    stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }
  if (intervention?.quotation_status === false) {
    stepLabelAndIcon.color = "text-red-600";
    stepLabelAndIcon.label = "Devis invalide";
    stepLabelAndIcon.icon = () => <XMarkIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }

  // Quotation Owner Validation
  if (intervention?.quotation_owner_validation === null) {
    stepLabelAndIcon.color = "text-yellow-600";
    stepLabelAndIcon.label = "Devis en attente de validation par le propriétaire";
    stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }
  if (intervention?.quotation_owner_validation === false) {
    stepLabelAndIcon.label = "Devis refusé par le propriétaire";
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }

  // Intervention Datetime
  if (intervention?.intervention_datetime === null) {
    stepLabelAndIcon.color = "text-yellow-600";
    stepLabelAndIcon.label = "En cours de planification avec le locataire";
    stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }

  // Intervention Status
  if (intervention?.intervention_status === null) {
    stepLabelAndIcon.color = "text-yellow-600";
    stepLabelAndIcon.label = "En cours d'intervention";
    stepLabelAndIcon.icon = () => <WrenchScrewdriverIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }
  if (intervention?.intervention_status === false) {
    stepLabelAndIcon.color = "text-red-600";
    stepLabelAndIcon.label = "Intervention annulée";
    stepLabelAndIcon.icon = () => <XMarkIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }

  // Intervention Bill
  if (intervention?.intervention_bill_path === null) {
    stepLabelAndIcon.color = "text-yellow-600";
    stepLabelAndIcon.label = "Redaction de la facture";
    stepLabelAndIcon.icon = () => <PencilSquareIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }
  if (intervention?.intervention_bill_status === false) {
    stepLabelAndIcon.color = "text-red-600";
    stepLabelAndIcon.label = "Facture refusée par le propriétaire";
    stepLabelAndIcon.icon = () => <XMarkIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }

  // Intervention Payment
  // TODO link to payment table [payment_id]
  if (intervention?.payment_status === null) {
    stepLabelAndIcon.color = "text-yellow-600";
    stepLabelAndIcon.label = "En attente de paiement";
    stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }
  if (intervention?.payment_status === false) {
    stepLabelAndIcon.color = "text-red-600";
    stepLabelAndIcon.label = "Paiement refusé";
    stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }
  if (intervention?.payment_status === true) {
    stepLabelAndIcon.color = "text-greenDK";
    stepLabelAndIcon.label = "Paiement effectué";
    stepLabelAndIcon.icon = () => <CheckBadgeIcon className="w-5" />;
    return <StepLabelAndIcon {...stepLabelAndIcon} />;
  }

  return <StepLabelAndIcon {...stepLabelAndIcon} />;
}
