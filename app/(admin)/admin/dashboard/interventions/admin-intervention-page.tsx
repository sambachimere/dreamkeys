'use client';

import { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AdminInterventionCard } from '@/components/views/interventions/admin/admin-intervention-card';
import { InterventionWithAllRelations } from '@/services/client/intervention-service';
import { useInterventionsStore } from '@/stores/InterventionsStore';
import { classNames } from '@/lib/classNames';

export const AdminInterventionPage = ({ session, allInterventions }) => {
  const t = useTranslation();
  const [
    userInterventions,
    fetchUserInterventions,
    isUserInterventionsLoading,
  ] = useInterventionsStore((state) => [
    state.userInterventions,
    state.fetchUserInterventions,
    state.isUserInterventionsLoading,
  ]);

  const [interventionsByAdresses, setInterventionsByAdresses] = useState<
    InterventionWithAllRelations[][]
  >([]);

  const [interventions, setInterventions] = useState<
    InterventionWithAllRelations[]
  >([]);

  useEffect(() => {
    // Aggregate by adresse
    const interventions = allInterventions.reduce(
      (acc, curr) => {
        const _currentPropertyId = curr?.property_id;
        const _currentPropertyInterventions = acc[_currentPropertyId] || [];

        return {
          ...acc,
          [_currentPropertyId]: [..._currentPropertyInterventions, curr],
        };
      },
      {} as { [propertyId: string]: InterventionWithAllRelations[] },
    );

    const _interventionsByAdresses = Object.entries(interventions).map(
      ([propertyId, interventions]) => {
        return interventions;
      },
    );

    // Flatten to prevent double iteration later on
    const _flattenInterventionsByAdresses = Object.entries(
      interventions,
    ).flatMap(([propertyId, interventions]) => {
      return interventions;
    });

    setInterventions(
      _flattenInterventionsByAdresses as InterventionWithAllRelations[],
    );
    setInterventionsByAdresses(
      _interventionsByAdresses as InterventionWithAllRelations[][],
    );
  }, [allInterventions]);

  return (
    <div className="p-4">
      <header className="mb-8">
        <h2 className="text-4xl">Intervention en cours</h2>
      </header>

      {/* LIST INCIDENT BY ADRESSE */}
      <div className={classNames('grid gap-4 sm:grid-cols-3 md:grid-cols-4')}>
        {interventionsByAdresses.map((interventions, interventionsIndex) => (
          <Fragment key={`${session?.user?.id}-${interventionsIndex}`}>
            {interventions.map((intervention, interventionIndex) => (
              <AdminInterventionCard
                key={`${session?.user?.id}-${intervention.intervention_id}`}
                intervention={intervention}
                isFirst={interventionIndex === 0}
              />
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
};
