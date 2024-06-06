"use client";

import Image from "next/image";

import { PlusCircleIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import Cautioneo from "@/public/logos/cautioneo.svg";
import SmartGarant from "@/public/logos/smartgarant.webp";
import Garantme from "@/public/logos/garantme.svg";
import { useEffect, useState } from "react";
import { INITIAL_GUARANTOR, useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { GuarantorInformationsForm } from "@/components/views/tenant/forms/guarantor-informations-form";
import { GuarantorTypes } from "@/types/database/guarantor/guarantor-types";

const PRIVATE_GUARANTORS: GuarantorInfos[] = [
  {
    name: "Cautioneo",
    logo: Cautioneo,
    description: "",
    link: "https://www.cautioneo.com/",
  },
  {
    name: "SmartGarant",
    logo: SmartGarant,
    description: "",
    link: "https://www.smart-garant.com/fr",
  },
  {
    name: "Garantme",
    logo: Garantme,
    description: "",
    link: "https://garantme.fr/fr",
  },
];

export function TenantOnboardingGuarantorsInformations() {
  const {
    currentGuarantors,
    setCurrentGuarantors,
    setSelectedGuarantorIndex,
    showGuarantorList,
    setShowGuarantorList,
    setIsValidForNextStep,
  } = useOnboardingTenantStore();

  // const [showGuarantorList, setShowGuarantorList] = useState<boolean>(false);
  useEffect(() => {
    function _getIsValidForNextStep() {
      let isValidForNextStep = true;

      for (const guarantor of currentGuarantors) {
        if (!guarantor.guarantor_type) {
          return false;
        }

        if (
          guarantor.guarantor_type === GuarantorTypes.PERSON &&
          (!guarantor.firstname ||
            !guarantor.email ||
            !guarantor.salary ||
            !guarantor.lastname ||
            !guarantor.firstname ||
            !guarantor.job_title ||
            !guarantor.company_name ||
            !guarantor.phone_number ||
            !guarantor.job_start_date ||
            !guarantor.professional_situation)
        ) {
          return false;
        } else if (
          guarantor.guarantor_type === GuarantorTypes.COMPANY &&
          (!guarantor.email || //
            !guarantor.company_name ||
            !guarantor.phone_number ||
            !guarantor.professional_situation)
        ) {
          return false;
        }
      }

      return isValidForNextStep;
    }

    setIsValidForNextStep(_getIsValidForNextStep());
  }, [currentGuarantors]);

  function handleAddNewGuarantor() {
    setCurrentGuarantors([
      ...currentGuarantors, //
      { ...INITIAL_GUARANTOR },
    ]);
  }

  function handleEditGuarantor(index: number) {
    setSelectedGuarantorIndex(index);
    setShowGuarantorList(false);
  }

  function handleRemoveGuarantor(index: number) {
    setCurrentGuarantors(currentGuarantors.toSpliced(index, 1));
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-start gap-5 px-5 py-5 text-blackDK sm:justify-center">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-3xl font-semibold sm:text-4xl">Ajoutez des garants à votre fiche</h1>
        <p className="mx-auto max-w-3xl space-y-4 sm:text-lg">
          Les profils avec garants sont très souvent étudiés en priorité. <br />
          Renseignez un seul garant à la fois.
        </p>
      </div>

      <div className="w-full space-y-7 rounded-[24px] bg-[#F7F7F7] p-6 sm:p-10">
        <div className="space-y-5 text-center">
          <h1 className="text-lg font-semibold sm:text-4xl md:text-xl">Vous n’avez pas de garant ?</h1>
          <p className="mx-auto max-w-2xl md:text-base">
            Découvrez des garants privés, partenaires de Dreamkeys, qui peuvent se porter caution pour renforcer votre
            dossier.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 sm:gap-10">
          {PRIVATE_GUARANTORS.map((guarantor) => (
            <PrivateGuarantor key={guarantor.name} guarantorInfos={guarantor} />
          ))}
        </div>
      </div>

      {/* <button onClick={() => setShowGuarantorList(!showGuarantorList)}>Show list</button> */}

      {showGuarantorList ? (
        <div className="w-full space-y-10 ">
          <div className="w-full border-t-[1px] border-[#848484]">
            {currentGuarantors.map((guarantor, index) => (
              <div className="grid grid-cols-2 items-center justify-around border-b-[1px] border-[#848484] py-5 text-center text-base font-semibold sm:flex md:py-10 md:text-xl">
                <div>
                  {/* <p>{`${guarantor.id === 1 ? '1er' : `${guarantor.id + 'ème'}`} locataire sur le bail`}</p> */}
                  <p>{`${index === 0 ? "1er" : `${index + 1 + "ème"}`} locataire sur le bail`}</p>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <p>
                    {guarantor.firstname} {guarantor.lastname}
                  </p>
                  <p className="text-sm font-normal text-[#848484] md:text-lg">
                    {guarantor.guarantor_type === GuarantorTypes.PERSON ? "(Personne physique)" : "(Personne morale)"}
                  </p>
                </div>
                <div
                  onClick={() => handleEditGuarantor(index)}
                  className="mr-5 mt-5 flex cursor-pointer items-center justify-end gap-2 text-[#848484] sm:mr-0 sm:mt-0"
                >
                  <PencilIcon className="h-7 w-7" />
                  <p className="hidden md:block">Modifier</p>
                </div>
                <div
                  onClick={() => handleRemoveGuarantor(index)}
                  className="ml-5 mt-5 flex cursor-pointer items-center justify-start gap-2 text-[#848484] sm:ml-0 sm:mt-0"
                >
                  <TrashIcon className="h-7 w-7" />
                  <p className="hidden md:block">Supprimer</p>
                </div>
              </div>
            ))}
          </div>
          <div
            onClick={() => handleAddNewGuarantor()}
            className="flex cursor-pointer items-center justify-center gap-2 text-lg font-semibold text-[#0085FF] md:text-xl"
          >
            <PlusCircleIcon className="h-8 w-8 text-[#0085FF] md:h-10 md:w-10" />
            <p>Ajouter un garant</p>
          </div>
        </div>
      ) : (
        <GuarantorInformationsForm />
      )}
    </div>
  );
}

type GuarantorInfos = {
  name: string;
  logo: string;
  description: string;
  link: string;
};
function PrivateGuarantor({ guarantorInfos }: { guarantorInfos: GuarantorInfos }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <div className="rounded-[13px] bg-white px-10 py-5">
        <Image src={guarantorInfos.logo} alt={`${guarantorInfos.name} logo`} className="w-32 sm:w-48" />
      </div>
      <a href={guarantorInfos.link} target="_blank">
        <Button
          onClick={() => {}}
          className="h-fit whitespace-nowrap rounded-full bg-[#0085FF] px-12 py-3 font-semibold text-white hover:bg-[#0085FF] hover:text-white"
        >
          Je découvre
        </Button>
      </a>
    </div>
  );
}
