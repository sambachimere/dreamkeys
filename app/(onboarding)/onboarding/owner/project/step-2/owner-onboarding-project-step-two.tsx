"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/custom/tabs";
import { cn } from "@/lib/utils";
import { useOnboardingOwnerStore } from "@/stores/onboarding/onboarding-owner-store";
import { useWebsiteStore } from "@/stores/website-store";
import { DreamKeysOffer } from "@/types/database/Properties/DreamkeysOffer";
import { DreamKeysOffers } from "@/types/database/dreamkeys-services-types";
import { ManagementOffers } from "@/types/database/mandates/management-offers";
import { RentalOffers } from "@/types/database/mandates/rental-offers";
import { useEffect } from "react";

export function OwnerOnboardingProjectStepTwo() {
  const {
    currentDreamkeysOfferTab,
    currentMandate,
    currentProperty,
    setCurrentDreamkeysOfferTab,
    setCurrentMandate,
    setCurrentProperty,
    setIsValidForNextStep,
  } = useOnboardingOwnerStore();

  useEffect(() => {
    function validateStep() {
      if (Boolean(currentMandate.rental_offer) || Boolean(currentMandate.management_offer)) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentMandate.rental_offer, currentMandate.management_offer]);

  function handleRentalOfferChange(rentalOffer: RentalOffers) {
    setCurrentMandate({
      ...currentMandate,
      rental_offer: currentMandate.rental_offer === rentalOffer ? null : rentalOffer,
    });
  }

  function handleManagementOfferChange(managementOffer: ManagementOffers) {
    setCurrentMandate({
      ...currentMandate,
      management_offer: currentMandate.management_offer === managementOffer ? null : managementOffer,
    });
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-start gap-5 px-5 py-5 pb-32 text-blackDK lg:py-0 lg:pb-0 xl:py-0 2xl:px-0">
      <div className="mb-5 text-center text-3xl font-semibold lg:text-5xl">
        <h1 className="">Choisissez l'offre qui vous convient</h1>
      </div>

      <Tabs
        defaultValue={currentDreamkeysOfferTab}
        value={currentDreamkeysOfferTab}
        className="flex h-full w-full flex-col items-center justify-start"
      >
        <div className="mb-5 flex w-full items-center justify-center">
          <TabsList className="h-14 rounded-full">
            <TabsTrigger
              className="h-full rounded-full px-8 text-lg font-bold data-[state=active]:bg-pinkDK data-[state=active]:text-white"
              value={DreamKeysOffers.RENTAL_ONLY}
              onClick={() => setCurrentDreamkeysOfferTab(DreamKeysOffers.RENTAL_ONLY)}
            >
              Mise en location
            </TabsTrigger>
            <TabsTrigger
              className="h-full rounded-full px-8 text-lg font-bold data-[state=active]:bg-pinkDK data-[state=active]:text-white"
              value={DreamKeysOffers.RENTAL_MANAGEMENT}
              onClick={() => setCurrentDreamkeysOfferTab(DreamKeysOffers.RENTAL_MANAGEMENT)}
            >
              Gestion locative
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value={DreamKeysOffers.RENTAL_ONLY} className="flex w-full">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-10">
            <DreamkeysOffer
              onClickOffer={() => handleRentalOfferChange("STANDARD")}
              selected={currentMandate.rental_offer === "STANDARD"}
              offerName="Mise en location"
              percent="75"
              services={
                <>
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Reportage photo détaillé avec une visite virtuelle 360°"
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Choix minutieux du locataire et validation du dossier par un conseillé dédié"
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4"
                    text="Rédaction du contrat de location et réalisation des états des lieux"
                  />
                </>
              }
            />
            <DreamkeysOffer
              onClickOffer={() => handleRentalOfferChange("PREMIUM")}
              selected={currentMandate.rental_offer === "PREMIUM"}
              premiumFormula
              offerName="Mise en location"
              percent="100"
              services={
                <>
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK opacity-2"
                    text="Tous les avantages inclus dans l'offre standard"
                    standard
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK opacity-2"
                    text="Récupération de vos clés où vous le souhaitez"
                    premium
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Gestion des travaux et de l'ameublement pré-location"
                    premium
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4"
                    text="Mise en avant via des publicités.
                Donc plus de choix entre les candidatures."
                    premium
                  />
                </>
              }
            />
          </div>
        </TabsContent>

        <TabsContent value={DreamKeysOffers.RENTAL_MANAGEMENT} className="flex w-full">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-10">
            <DreamkeysOffer
              onClickOffer={() => handleManagementOfferChange("STANDARD")}
              selected={currentMandate.management_offer === "STANDARD"}
              offerName="Gestion locative"
              percent="75"
              services={
                <>
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Paiement des loyers à J+5"
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Gestion administrative & comptable :"
                    subText="Quittances de loyers, avis d'échéances, préavis, gestion du dépôt de garantie..."
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4"
                    text="Gestion de la relation avec votre locataire et des incidents dans les logements"
                  />
                </>
              }
            />
            <DreamkeysOffer
              onClickOffer={() => handleManagementOfferChange("PREMIUM")}
              selected={currentMandate.management_offer === "PREMIUM"}
              premiumFormula
              offerName="Gestion locative"
              percent="100"
              services={
                <>
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK opacity-2"
                    text="Tous les avantages inclus dans l'offre standard"
                    standard
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK opacity-2"
                    text="Paiement de vos charges de copropriété"
                    premium
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4 border-b-[1.5px] border-blackDK"
                    text="Relocation offerte si votre locataire reste moins de 6 mois"
                    premium
                  />
                  <Service
                    classNames="text-sm md:text-lg py-4"
                    text="Gestion intégrale de votre contentieux en cas d’impayé."
                    premium
                  />
                </>
              }
            />
          </div>
        </TabsContent>
      </Tabs>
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
        "group rounded-[26px] border-[4px] border-transparent hover:border-[4px] hover:border-[#04A357] hover:bg-[#F5FFF9]",
        selected ? "border-[4px] border-[#04A357] bg-[#F5FFF9]" : "",
      )}
      onClick={onClickOffer}
    >
      <div className="flex h-full cursor-pointer flex-col items-center rounded-[26px] border-2 p-2 px-4 text-blackDK group-hover:border-transparent sm:p-5">
        <div className="w-full py-2 md:px-10 lg:pb-10 lg:pt-10">
          <div className="flex items-center justify-around">
            <div className="w-full space-y-3 text-center">
              <p
                className={cn(
                  "mx-auto w-full rounded-lg px-2 py-1 font-medium sm:w-fit lg:text-lg",
                  !premiumFormula ? "bg-blackDK text-white" : "bg-[#04A357] text-white",
                )}
              >
                {!premiumFormula ? "Standard" : "Premium"}
              </p>
              <p className="text-base font-semibold lg:text-2xl">{offerName}</p>
            </div>

            <div className="mx-2 h-20 w-[1px] bg-blackDK" />

            <div className="w-full space-y-3 text-center">
              <p className="text-2xl font-semibold lg:text-3xl">{percent}%</p>
              <p className="mt-2 text-center text-base md:text-xl">d'un mois de loyer</p>
            </div>
          </div>
        </div>

        <div className="w-full">{services}</div>
      </div>
    </div>
  );
}

function Service({
  premium = false,
  standard = false,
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
        premium && !premiumFormula ? "opacity-20" : "opacity-100"
      }`}
    >
      {premium ? (
        <p className="w-[75px] min-w-[75px] rounded-lg bg-[#04A357] px-2 py-1 text-center text-sm font-normal text-white md:text-sm">
          Premium
        </p>
      ) : standard ? (
        <p className="hidden w-[75px] min-w-[75px] rounded-lg bg-blackDK px-2 py-1 text-center text-sm font-normal text-white sm:block md:text-sm">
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
