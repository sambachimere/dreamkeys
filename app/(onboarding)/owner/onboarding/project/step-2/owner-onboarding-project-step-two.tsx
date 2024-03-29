'use client';

import { cn } from '@/lib/utils';
import { useOwnerOnboardingStore } from '@/stores/owner-onboarding-store';
import { useWebsiteStore } from '@/stores/website-store';
import {
  DreamKeysServicesStates,
  DreamKeysOffers,
} from '@/types/database/dreamkeys-services-types';

export function OwnerOnboardingProjectStepTwo() {
  const [ownerOnboardingProjectInfos, toggleOffer] = useOwnerOnboardingStore(
    (state) => [state.ownerOnboardingProjectInfos, state.toggleOffer],
  );

  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-32 lg:min-h-[calc(100vh-5rem)] lg:py-20 lg:pb-0 xl:py-16 2xl:px-0">
      <div className="mb-5 space-y-5 text-center text-4xl font-semibold lg:text-5xl">
        <h1 className="">Choisissez l'offre qui vous convient</h1>
        <h2 className="text-[#04A357] underline">Mise en location</h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-10">
        <DreamkeysOffer
          onClickOffer={() =>
            toggleOffer(
              DreamKeysOffers.RENTAL_ONLY,
              DreamKeysServicesStates.STANDARD,
            )
          }
          selected={
            ownerOnboardingProjectInfos.rental_offer ===
            DreamKeysServicesStates.STANDARD
          }
          percent="75"
          offerName="Mise en location"
          services={
            <>
              <Service
                classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Reportage photo détaillé avec une visite virtuelle 360°"
              />
              <Service
                classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Choix minutieux du locataire et validation du dossier par un conseillé dédié"
              />
              <Service
                classNames="text-md md:text-lg py-4"
                text="Rédaction du contrat de location et réalisation des états des lieux"
              />
            </>
          }
        />
        <DreamkeysOffer
          onClickOffer={() =>
            toggleOffer(DreamKeysOffers.RENTAL_ONLY, DreamKeysServicesStates.PREMIUM)
          }
          premiumFormula
          offerName="Mise en location"
          selected={
            ownerOnboardingProjectInfos.rental_offer ===
            DreamKeysServicesStates.PREMIUM
          }
          percent="100"
          services={
            <>
              <Service
                classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK opacity-2"
                text="Tous les avantages inclus dans l'offre standard"
                standard
              />
              <Service
                classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK opacity-2"
                text="Récupération de vos clés où vous le souhaitez"
                premium
              />
              <Service
                classNames="text-md md:text-lg py-4 border-b-[1.5px] border-blackDK"
                text="Gestion des travaux et de l'ameublement pré-location"
                premium
              />
              <Service
                classNames="text-md md:text-lg py-4"
                text="Mise en avant via des publicités.
                Donc plus de choix entre les candidatures."
                premium
              />
            </>
          }
        />
      </div>
    </div>
  );
}

function DreamkeysOffer({
  onClickOffer,
  offerName,
  selected,
  percent,
  services,
  premiumFormula,
}: {
  onClickOffer: () => void;
  offerName: string;
  selected: boolean;
  percent: string;
  services: React.ReactNode;
  premiumFormula?: boolean;
}) {
  return (
    <div
      className={cn(
        'group rounded-[26px] border-[4px] border-transparent hover:border-[4px] hover:border-[#04A357] hover:bg-[#F5FFF9]',
        selected ? 'border-[4px] border-[#04A357] bg-[#F5FFF9]' : '',
      )}
      onClick={onClickOffer}
    >
      <div className="text-blackDK flex h-full cursor-pointer flex-col items-center rounded-[26px] border-2 py-5 group-hover:border-transparent">
        <div className="w-full px-5 pb-5 pt-10 md:px-10 lg:pb-10 lg:pt-10">
          <div className="flex items-center justify-around">
            <div className="space-y-3 text-center">
              <p
                className={`mx-auto w-fit font-medium lg:text-lg ${!premiumFormula ? 'bg-blackDK text-white' : 'bg-[#04A357] text-white'} rounded-lg px-2 py-1`}
              >
                {!premiumFormula ? 'Standard' : 'Premium'}
              </p>
              <p className="text-xl font-semibold lg:text-2xl">{offerName}</p>
            </div>
            <div className="bg-blackDK h-20 w-[1px]" />
            <div className="space-y-3 text-center">
              <p className="text-2xl font-semibold lg:text-3xl">{percent}%</p>
              <p className="mt-2 text-center text-lg md:text-xl">
                d'un mois de loyer
              </p>
            </div>
          </div>
        </div>
        <div className="w-full px-5 md:px-10">{services}</div>
      </div>
    </div>
  );
}

function Service({
  premium = false,
  standard,
  classNames,
  text,
  subText,
}: {
  premium?: boolean;
  standard?: boolean;
  classNames?: string;
  text;
  subText?: string;
}) {
  const [premiumFormula] = useWebsiteStore((state) => [state.premiumFormula]);

  return (
    <div
      className={`items-center gap-5 space-y-2  sm:flex sm:space-y-0 ${classNames} ${
        premium && !premiumFormula ? 'opacity-20' : 'opacity-100'
      }`}
    >
      {premium ? (
        <p className="w-[75px] min-w-[75px] rounded-lg bg-[#04A357] px-2 py-1 text-center text-sm font-normal text-white md:text-sm">
          Premium
        </p>
      ) : standard ? (
        <p className="bg-blackDK w-[75px] min-w-[75px] rounded-lg px-2 py-1 text-center text-sm font-normal text-white md:text-sm">
          Standard
        </p>
      ) : null}

      <div className="flex gap-4">
        <div>
          <p className="text-[16px]">{text}</p>
          <p className="text-sm font-normal">{subText}</p>
        </div>
      </div>
    </div>
  );
}
