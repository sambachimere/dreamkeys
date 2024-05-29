"use client";

import { CheckIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

export function OwnerOnboardingProjectStepThree() {
  const { currentMandate, setCurrentMandate, setIsValidForNextStep } = useOwnerCreatePropertyStore();

  useEffect(() => {
    function validateStep() {
      if (currentMandate.has_insurance !== undefined) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentMandate.has_insurance]);

  function handleInsuranceChange(hasInsurance: boolean) {
    setCurrentMandate({
      ...currentMandate,
      has_insurance: hasInsurance,
    });
  }

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-center gap-5 px-5 pt-32 text-blackDK 2xl:h-fit 2xl:px-0 2xl:pt-0">
      <div className="max-w-4xl text-center">
        <h1 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">
          Souhaitez vous ajouter une assurance loyer impayés
        </h1>
      </div>

      <div className="flex h-full flex-col">
        <div className="mb-5 flex justify-center py-4 ">
          <div className="inline-flex rounded-full bg-[#F6F6F7] shadow">
            <button
              onClick={() => handleInsuranceChange(true)}
              className={`rounded-full px-8 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#04A357] focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl ${
                currentMandate.has_insurance && "bg-[#04A357] text-white"
              }`}
            >
              Oui
            </button>
            <button
              onClick={() => handleInsuranceChange(false)}
              className={`rounded-full px-8 py-3 text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#04A357] focus:ring-offset-2 focus:ring-offset-gray-100 md:text-xl ${
                !currentMandate.has_insurance && "bg-[#04A357] text-white"
              }`}
            >
              Non
            </button>
          </div>
        </div>

        <div className="rounded-[26px] bg-[#F5F5F7]">
          <div
            className={cn(
              "rounded-[26px] border-[4px] p-5",
              currentMandate.has_insurance ? "border-[#83DDA4] bg-[#EFFFF7]" : "",
            )}
          >
            <div className="space-y-3 text-center">
              <h1 className="mx-auto w-fit rounded-lg bg-blackDK px-4 py-2 text-lg font-semibold text-white sm:text-xl">
                Assurance loyer impayés
              </h1>
              <p className="text-3xl font-semibold sm:text-4xl lg:text-5xl">2.5 %</p>
              <p className="text-md sm:text-lg md:text-xl">d'un mois de loyer</p>
            </div>
          </div>
          <div className="space-y-5 p-5">
            <Service
              text="Couvrez les loyers impayés, les détoriorations immobilières, votre protection juridique et le taux d'effort locataire"
              subText={
                <div className="mt-2 space-y-1">
                  <p className="w-fit rounded-md bg-[#FFD6E4] px-2 py-1 text-[12px] font-semibold sm:text-[15px]">
                    Plafonds :{" "}
                  </p>
                  <div className="space-y-1 text-[12px] sm:text-[15px]">
                    <p>
                      Loyers impayés : aucune limite de montant ni de durée{" "}
                      <span className="text-[#6C6C7C]">(sans franchise)</span>
                    </p>
                    <p>
                      Déterioration immobilière : 10 000€ par sinistre et par lot{" "}
                      <span className="text-[#6C6C7C]">(sans franchise)</span>
                    </p>
                    <p>
                      Protection juridique : 16 000 TTC maximum{" "}
                      <span className="text-[#6C6C7C]">(200€ de franchise)</span>
                    </p>
                    <p>Taux d'effort locataire : maximum 40%</p>
                  </div>
                </div>
              }
            />
            <Service text="Dreamkeys présente et fait valider les dossiers locatifs auprès de votre assureur" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Service({ classNames, text, subText }: { classNames?: string; text: string; subText?: JSX.Element }) {
  return (
    <div className={`items-center gap-5 space-y-2 sm:flex sm:space-y-0 ${classNames}`}>
      <div className="flex max-w-6xl items-start gap-3">
        <CheckIcon className="bg-semibold w-[20px] min-w-[30px] text-[#04A357] sm:w-[30px] sm:min-w-[30px]" />
        <div>
          <p className="text-md font-semibold sm:text-lg md:text-xl">{text}</p>
          <div className="">{subText}</div>
        </div>
      </div>
    </div>
  );
}
