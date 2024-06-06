"use client";

import { PlusCircleIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { TenantInformationsForm } from "@/components/views/tenant/forms/tenant-informations-form";
import { TenantTypes } from "@/types/database/tenant/tenant-types";
import { INITIAL_TENANT, useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { useEffect, useState } from "react";

export function TenantOnboardingTenantsInformations() {
  const {
    currentTenants,
    setCurrentTenants,
    setSelectedTenantIndex,
    showTenantList,
    setShowTenantList,
    setIsValidForNextStep,
  } = useOnboardingTenantStore();

  useEffect(() => {
    function _getIsValidForNextStep() {
      let isValidForNextStep = true;

      for (const tenant of currentTenants) {
        if (!tenant.tenant_type) {
          return false;
        }

        if (
          tenant.tenant_type === TenantTypes.PERSON &&
          (!tenant.firstname ||
            !tenant.email ||
            !tenant.salary ||
            !tenant.lastname ||
            !tenant.firstname ||
            !tenant.job_title ||
            !tenant.company_name ||
            !tenant.phone_number ||
            !tenant.job_start_date ||
            !tenant.professional_situation)
        ) {
          return false;
        } else if (
          tenant.tenant_type === TenantTypes.COMPANY &&
          (!tenant.email || //
            !tenant.company_name ||
            !tenant.phone_number ||
            !tenant.professional_situation)
        ) {
          return false;
        }
      }

      return isValidForNextStep;
    }

    setIsValidForNextStep(_getIsValidForNextStep());
  }, [currentTenants]);

  function handleAddNewTenant() {
    setCurrentTenants([
      ...currentTenants, //
      { ...INITIAL_TENANT },
    ]);
  }

  function handleEditTenant(index: number) {
    setSelectedTenantIndex(index);
    setShowTenantList(false);
  }

  function handleRemoveTenant(index: number) {
    setCurrentTenants(currentTenants.toSpliced(index, 1));
  }

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-start gap-5 px-5 py-5 text-blackDK sm:justify-center">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">Parlez-nous des locataires</h1>
        <p className="mx-auto max-w-3xl space-y-4 sm:text-lg md:text-xl">
          Au cours de cette étape, renseignez les informations concernant chacun des locataires du futur logement. Les
          noms renseignés seront ceux qui apparaîtront sur le bail.
        </p>
      </div>

      {/* <button onClick={() => setShowTenantList(!showTenantList)}>show list</button> */}

      {showTenantList ? (
        <div className="w-full space-y-10 ">
          <div className="w-full border-t-[1px] border-[#848484]">
            {currentTenants.map((tenant, index) => (
              <div className="grid grid-cols-2 items-center justify-around border-b-[1px] border-[#848484] py-5 text-center text-base font-semibold sm:flex md:py-10 md:text-xl">
                <div>
                  {/* <p>{`${tenant.id === 1 ? '1er' : `${tenant.id + 'ème'}`} locataire sur le bail`}</p> */}
                  <p>{`${index === 0 ? "1er" : `${index + 1 + "ème"}`} locataire sur le bail`}</p>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <p>
                    {tenant.firstname} {tenant.lastname}
                  </p>
                  <p className="text-sm font-normal text-[#848484] md:text-lg">
                    {tenant.tenant_type === TenantTypes.PERSON ? "(Personne physique)" : "(Personne morale)"}
                  </p>
                </div>
                <div
                  onClick={() => handleEditTenant(index)}
                  className="mr-5 mt-5 flex cursor-pointer items-center justify-end gap-2 text-[#848484] sm:mr-0 sm:mt-0"
                >
                  <PencilIcon className="h-7 w-7" />
                  <p className="hidden md:block">Modifier</p>
                </div>
                <div
                  onClick={() => handleRemoveTenant(index)}
                  className="ml-5 mt-5 flex cursor-pointer items-center justify-start gap-2 text-[#848484] sm:ml-0 sm:mt-0"
                >
                  <TrashIcon className="h-7 w-7" />
                  <p className="hidden md:block">Supprimer</p>
                </div>
              </div>
            ))}
          </div>
          <div
            onClick={() => handleAddNewTenant()}
            className="flex cursor-pointer items-center justify-center gap-2 text-lg font-semibold text-[#0085FF] md:text-xl"
          >
            <PlusCircleIcon className="h-8 w-8 text-[#0085FF] md:h-10 md:w-10" />
            <p>Ajouter un locataire</p>
          </div>
        </div>
      ) : (
        <div className="w-full rounded-[24px] bg-[#F7F7F7] p-6 sm:p-10">
          <div className="mx-auto max-w-3xl">
            <TenantInformationsForm />
          </div>
        </div>
      )}
    </div>
  );
}
