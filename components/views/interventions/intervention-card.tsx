import { format } from 'date-fns';
import { t } from 'i18next';
import Link from 'next/link';

import {
  ArrowPathIcon,
  XMarkIcon,
  ClockIcon,
  WrenchScrewdriverIcon,
  PencilSquareIcon,
  CheckBadgeIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';
import { IncidentTypes } from '@/types/database/IncidentTypes';
import { InterventionWithAllRelations } from '@/services/client/intervention-service';
import { classNames } from '@/lib/classNames';
import { getIncidentIconByType } from '@/lib/InterventionUtils';
import { Loader } from '@/components/ui/custom/loader/loader';
import { truncateSentence } from '@/lib/utils';

type InterventionCardProps = {
  intervention;
  isFirst?: boolean;
};
export function InterventionCard({
  intervention,
  isFirst,
}: InterventionCardProps) {
  // console.log("InterventionCard -> intervention: ", intervention);

  const _StepLabelAndIcon = (params: {
    color: string;
    icon: () => JSX.Element;
    label: string;
  }) => (
    <div
      className={classNames(
        'grid grid-cols-[20px_1fr] gap-2 border-b-2 border-gray-200',
        params.color || 'text-blue-600',
      )}
    >
      <params.icon />
      <p>{params.label}</p>
    </div>
  );

  const _ComputedStepLabelAndIcon = () => {
    const stepLabelAndIcon = {
      color: 'text-blue-600',
      label: 'Traitement par votre gestionaire',
      icon: () => <ArrowPathIcon className="w-5" />,
    };

    // Review Status
    if (intervention.review_status === null) {
      stepLabelAndIcon.color = 'text-blue-600';
      stepLabelAndIcon.label = 'Traitement par votre gestionaire';
      stepLabelAndIcon.icon = () => <ArrowPathIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }
    if (intervention.review_status === false) {
      stepLabelAndIcon.color = 'text-red-600';
      stepLabelAndIcon.label = 'Traitement rejecté par votre gestionaire';
      stepLabelAndIcon.icon = () => <XMarkIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }

    // Quotation Status
    if (intervention.quotation_status === null) {
      stepLabelAndIcon.color = 'text-yellow-600';
      stepLabelAndIcon.label = "En attente du devis de l'intervention";
      stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }
    if (intervention.quotation_status === false) {
      stepLabelAndIcon.color = 'text-red-600';
      stepLabelAndIcon.label = 'Devis invalide';
      stepLabelAndIcon.icon = () => <XMarkIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }

    // Quotation Owner Validation
    if (intervention.quotation_owner_validation === null) {
      stepLabelAndIcon.color = 'text-yellow-600';
      stepLabelAndIcon.label =
        'Devis en attente de validation par le propriétaire';
      stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }
    if (intervention.quotation_owner_validation === false) {
      stepLabelAndIcon.label = 'Devis refusé par le propriétaire';
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }

    // Intervention Datetime
    if (intervention.intervention_datetime === null) {
      stepLabelAndIcon.color = 'text-yellow-600';
      stepLabelAndIcon.label = 'En cours de planification avec le locataire';
      stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }

    // Intervention Status
    if (intervention.intervention_status === null) {
      stepLabelAndIcon.color = 'text-yellow-600';
      stepLabelAndIcon.label = "En cours d'intervention";
      stepLabelAndIcon.icon = () => <WrenchScrewdriverIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }
    if (intervention.intervention_status === false) {
      stepLabelAndIcon.color = 'text-red-600';
      stepLabelAndIcon.label = 'Intervention annulée';
      stepLabelAndIcon.icon = () => <XMarkIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }

    // Intervention Bill
    if (intervention.intervention_bill_path === null) {
      stepLabelAndIcon.color = 'text-yellow-600';
      stepLabelAndIcon.label = 'Redaction de la facture';
      stepLabelAndIcon.icon = () => <PencilSquareIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }
    if (intervention.intervention_bill_status === false) {
      stepLabelAndIcon.color = 'text-red-600';
      stepLabelAndIcon.label = 'Facture refusée par le propriétaire';
      stepLabelAndIcon.icon = () => <XMarkIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }

    // Intervention Payment
    // TODO link to payment table [payment_id]
    if (intervention.payment_status === null) {
      stepLabelAndIcon.color = 'text-yellow-600';
      stepLabelAndIcon.label = 'En attente de paiement';
      stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }
    if (intervention.payment_status === false) {
      stepLabelAndIcon.color = 'text-red-600';
      stepLabelAndIcon.label = 'Paiement refusé';
      stepLabelAndIcon.icon = () => <ClockIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }
    if (intervention.payment_status === true) {
      stepLabelAndIcon.color = 'text-greenDK';
      stepLabelAndIcon.label = 'Paiement effectué';
      stepLabelAndIcon.icon = () => <CheckBadgeIcon className="w-5" />;
      return <_StepLabelAndIcon {...stepLabelAndIcon} />;
    }

    return <_StepLabelAndIcon {...stepLabelAndIcon} />;
  };

  function _IncidentIconByType(props: { incidentType: IncidentTypes }) {
    const _IncidentIcon = getIncidentIconByType({
      incidentType: props.incidentType,
    });
    return <_IncidentIcon className="h-full w-6" />;
  }

  // if (!intervention || !intervention.properties) {
  //   return <Loader />;
  // }
  if (!intervention) {
    return <Loader />;
  }

  return (
    <div className="flex flex-col gap-6">
      <header
        className={classNames(
          'flex justify-center rounded-md bg-gray-200 px-10 py-4 font-semibold text-gray-500',
        )}
      >
        {/* INTERVENTION STEP */}
        <h3>Déclaration</h3>
      </header>

      {/* <div className={classNames("h-full flex flex-col shadow-shadowDK rounded-md", "[&>div]:p-5 [&_*]:leading-tight")}> */}
      <div
        className={classNames(
          'shadow-shadowDK flex h-full flex-col justify-between rounded-md',
          '[&>div]:p-5 [&_*]:leading-tight',
          isFirst ? 'border-l-4 border-red-500' : '',
        )}
      >
        {/* INTERVENTION ADRESSE */}
        <div className="flex h-full flex-col gap-1 border-b-2 border-gray-200">
          <Link
            href={`/user/owner/interventions/${intervention.intervention_id}`}
          >
            {/* <p className="text-greenDK text-lg">{intervention.properties.address}</p> */}
            <p className="text-greenDK text-lg">
              {truncateSentence(intervention.address, 35)}
            </p>
          </Link>
          <p className="text-md text-gray-500">
            {intervention.surface?.toLocaleString('fr')}m² -{' '}
            {intervention.rent?.toLocaleString('fr')}€
          </p>
          <p className="text-md text-grayDK">{intervention.floor_nb}e étage</p>
        </div>

        {/* INTERVENTION DETAILS */}
        <div className="h-full border-b-2 border-gray-200">
          {/* temp-error-type-fix? */}
          {intervention.intervention_created_at && (
            <div className="flex items-center gap-2">
              <_IncidentIconByType
                incidentType={intervention.intervention_type}
              />
              <p className="text-md">
                Incident{' '}
                <span className="text-greenDK font-semibold">
                  {t(intervention.intervention_type)}
                </span>{' '}
                déclaré le{' '}
                <span className="text-greenDK font-semibold">
                  {format(
                    new Date(intervention.intervention_created_at),
                    "dd/MM/yyyy 'à' HH:mm",
                  )}
                </span>{' '}
                {/* par le proprietaire */}
              </p>
            </div>
          )}
        </div>

        {/* INTERVENTION STATUS */}
        <_ComputedStepLabelAndIcon />

        <div>
          <Link
            href={`/user/owner/interventions/${intervention.intervention_id}`}
            className="text-greenDK grid grid-cols-[20px_1fr] items-center gap-2"
          >
            <ChevronRightIcon className="w-6" />
            <p className="underline">Voir le detail de l'incident</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
