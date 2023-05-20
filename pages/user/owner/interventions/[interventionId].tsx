import { useInterventionsStore } from "@/stores/InterventionsStore";
import { IncidentTypes } from "@/types/database/IncidentTypes";
import { getIncidentIconByType } from "@/utils/InterventionUtils";
import { ChevronLeftIcon } from "@heroicons/react/20/solid";
import { useSession } from "@supabase/auth-helpers-react";
import { format } from "date-fns";
import type { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

const InterventionDetailsPage: NextPage = () => {
  const session = useSession();
  const router = useRouter();
  const { t } = useTranslation();
  const { interventionId } = router.query;

  useEffect(() => {
    if (!interventionId || !session?.user?.id) {
      return;
    }

    fetchUserInterventionById({ userId: session?.user?.id, interventionId: Number(interventionId) });
  }, [session?.user?.id, interventionId]);

  const [selectedIntervention, fetchUserInterventionById] = useInterventionsStore((state) => [
    state.selectedIntervention,
    state.fetchUserInterventionById,
  ]);

  function _IconByIncidentType(props: { incidentType: IncidentTypes; classNames?: string }) {
    const _Icon = getIncidentIconByType({ incidentType: props.incidentType });
    return <_Icon className={props.classNames} />;
  }

  return (
    <div className="flex flex-col justify-center p-4">
      <header className="flex flex-col gap-8 mb-6">
        <h2 className="text-4xl">Détails de l'intervention</h2>

        <Link href="/user/owner/interventions" className="flex items-center text-grayDK hover:text-greenDK -translate-x-1">
          <ChevronLeftIcon className="w-6" />
          <p className="underline">Retour aux interventions</p>
        </Link>
      </header>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 text-3xl text-greenDK">
          <p>{selectedIntervention.properties.address}</p>
          <span>•</span>
          <p>{selectedIntervention.properties.surface}m² </p>
          <span className="w-3 h-[3px] bg-greenDK rounded" /> {selectedIntervention.properties.price}€
        </div>
        <div className="flex items-center gap-2 text-xl">
          <_IconByIncidentType incidentType={selectedIntervention.intervention_type as IncidentTypes} classNames="h-8" />
          <p className="text-2xl">{t(selectedIntervention.intervention_type)}</p>
          <span className="w-3 h-[3px] bg-greenDK rounded"></span>
          <p className="translate-y-[1px]">
            Déclarer le <span>{format(new Date(selectedIntervention.created_at), "dd/MM/yyyy 'à' HH:mm")}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default InterventionDetailsPage;
