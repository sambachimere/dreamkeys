import { InterventionCard } from "@/components/Interventions/InterventionCard";
import { Loader } from "@/components/UI/Loader/Loader";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import { NextPageWithLayout } from "@/pages/_app";
import { InterventionWithAllRelations } from "@/services/InterventionService";
import { useInterventionsStore } from "@/stores/InterventionsStore";
import { classNames } from "@/utils/classNames";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";
import { Fragment, ReactElement, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const InterventionPage: NextPageWithLayout = () => {
  const session = useSession();
  const t = useTranslation();
  const [userInterventions, fetchUserInterventions, isUserInterventionsLoading] = useInterventionsStore((state) => [
    state.userInterventions,
    state.fetchUserInterventions,
    state.isUserInterventionsLoading,
  ]);

  const [interventionsByAdresses, setInterventionsByAdresses] = useState<InterventionWithAllRelations[][]>([]);

  const [interventions, setInterventions] = useState<InterventionWithAllRelations[]>([]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    fetchUserInterventions({ userId: session?.user?.id });
  }, [session?.user?.id]);

  useEffect(() => {
    // Aggregate by adresse
    const interventions = userInterventions.reduce((acc, curr) => {
      const _currentPropertyId = curr.properties.property_id;
      const _currentPropertyInterventions = acc[_currentPropertyId] || [];

      return {
        ...acc,
        [_currentPropertyId]: [..._currentPropertyInterventions, curr],
      };
    }, {} as { [propertyId: string]: InterventionWithAllRelations[] });

    const _interventionsByAdresses = Object.entries(interventions).map(([propertyId, interventions]) => {
      return interventions;
    });

    // Flatten to prevent double iteration later on
    const _flattenInterventionsByAdresses = Object.entries(interventions).flatMap(([propertyId, interventions]) => {
      return interventions;
    });

    setInterventions(_flattenInterventionsByAdresses);
    setInterventionsByAdresses(_interventionsByAdresses);
  }, [userInterventions]);

  return (
    <div className="p-4">
      <header className="mb-8">
        <h2 className="text-4xl">Intervention en cours</h2>
      </header>

      <div className="mb-6">
        <Link className="w-fit flex items-center gap-2 group hover:text-greenDK" href="/user/owner/interventions/create">
          <div className="w-fit p-1 bg-orange-500 rounded-full text-white group-hover:bg-greenDK">
            <PlusIcon className="w-6" />
          </div>
          <p>Declarer un incident</p>
        </Link>
      </div>

      {/* LIST INCIDENT BY ADRESSE */}
      <div className={classNames("grid sm:grid-cols-3 md:grid-cols-4 gap-4")}>
        {isUserInterventionsLoading ? (
          <Loader />
        ) : (
          interventionsByAdresses.map((interventions, interventionsIndex) => (
            <Fragment key={`${session?.user?.id}-${interventionsIndex}`}>
              {interventions.map((intervention, interventionIndex) => (
                <InterventionCard
                  key={`${session?.user?.id}-${intervention.intervention_id}`}
                  intervention={intervention}
                  isFirst={interventionIndex === 0}
                />
              ))}
            </Fragment>
          ))
        )}
      </div>

      {/* <div className={classNames("grid grid-cols-3 md:grid-cols-4 gap-4")}>
        {interventions.map((intervention) => (
          <InterventionCard key={`${session?.user?.id}-${intervention.intervention_id}`} intervention={intervention} />
        ))}
      </div> */}
    </div>
  );
};

InterventionPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default InterventionPage;
