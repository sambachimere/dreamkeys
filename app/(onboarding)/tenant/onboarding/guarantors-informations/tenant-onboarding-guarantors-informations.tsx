'use client';

import Image from 'next/image';

import {
  PlusCircleIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

import { TenantInformationsForm } from '@/components/views/tenant/forms/tenant-informations-form';

import {
  initialTenant,
  useTenantOnboardingStore,
} from '@/stores/tenant-onboarding-store';

import { TenantTypes } from '@/types/database/tenant/tenant-types';
import { Button } from '@/components/ui/button';

import Cautioneo from '@/public/logos/cautioneo.svg';
import SmartGarant from '@/public/logos/smartgarant.webp';
import Garantme from '@/public/logos/garantme.svg';

const privateGuarantors = [
  {
    name: 'Cautioneo',
    logo: Cautioneo,
    description: '',
  },
  {
    name: 'SmartGarant',
    logo: SmartGarant,
    description: '',
  },
  {
    name: 'Garantme',
    logo: Garantme,
    description: '',
  },
];

export function TenantOnboardingGuarantorsInformations() {
  const [
    tenantOnboardingInfos,
    setTenantOnboardingInfos,
    addTenant,
    removeTenant,
    toggleTenantForm,
  ] = useTenantOnboardingStore((state) => [
    state.tenantOnboardingInfos,
    state.setTenantOnboardingInfos,
    state.addTenant,
    state.removeTenant,
    state.toggleTenantForm,
  ]);

  console.log(
    'tenantOnboardingInfos -> tenants: ',
    tenantOnboardingInfos.tenants,
  );

  const formsAreClosed = tenantOnboardingInfos.tenants.every(
    (tenant) => tenant.formIsOpen === false,
  );
  console.log('formsAreClosed: ', formsAreClosed);

  // const guarantorTypes = [
  //   { id: PreviousLessor.RELATIVE, SVG: User },
  //   { id: PreviousLessor.AGENCY, SVG: Building2 },
  //   { id: PreviousLessor.PRIVATE_OWNER, SVG: LucideIconHandshakeFullSize },
  //   { id: PreviousLessor.PRIVATE_OWNER, SVG: LucideIconHandshakeFullSize },
  // ];

  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-20 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-40 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">
          Ajoutez des garants à votre fiche
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 sm:text-lg md:text-xl">
          Les profils avec garants sont très souvent étudiés en priorité. <br />
          Renseignez un seul garant à la fois.
        </p>
      </div>

      <div className="w-full space-y-7 rounded-[24px] bg-[#F7F7F7] p-6 sm:p-10">
        <div className="space-y-5 text-center">
          <h1 className="text-lg font-semibold sm:text-4xl md:text-xl">
            Vous n’avez pas de garant ?
          </h1>
          <p className="mx-auto max-w-3xl md:text-lg">
            Découvrez des garants privés, partenaires de Dreamkeys, qui peuvent
            se porter caution pour renforcer votre dossier.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3 sm:gap-10">
          {privateGuarantors.map((guarantor, index) => (
            <PrivateGuarantor key={guarantor.name} guarantorInfos={guarantor} />
          ))}
        </div>
      </div>

      {formsAreClosed ? (
        <div className="w-full space-y-10 ">
          <div className="w-full border-t-[1px] border-[#848484]">
            {tenantOnboardingInfos.tenants.map((tenant, index) => (
              <div className="grid grid-cols-2 items-center justify-around border-b-[1px] border-[#848484] py-5 text-center text-base font-semibold sm:flex md:py-10 md:text-xl">
                <div>
                  {/* <p>{`${tenant.id === 1 ? '1er' : `${tenant.id + 'ème'}`} locataire sur le bail`}</p> */}
                  <p>{`${index === 0 ? '1er' : `${index + 1 + 'ème'}`} locataire sur le bail`}</p>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <p>
                    {tenant.firstname} {tenant.lastname}
                  </p>
                  <p className="text-sm font-normal text-[#848484] md:text-lg">
                    {tenant.tenant_type === TenantTypes.PERSON
                      ? '(Personne physique)'
                      : '(Personne morale)'}
                  </p>
                </div>
                <div
                  onClick={() => toggleTenantForm(tenant.id)}
                  className="mr-5 mt-5 flex cursor-pointer items-center justify-end gap-2 text-[#848484] sm:mr-0 sm:mt-0"
                >
                  <PencilIcon className="h-7 w-7" />
                  <p className="hidden md:block">Modifier</p>
                </div>
                <div
                  onClick={() => removeTenant(tenant.id)}
                  className="ml-5 mt-5 flex cursor-pointer items-center justify-start gap-2 text-[#848484] sm:ml-0 sm:mt-0"
                >
                  <TrashIcon className="h-7 w-7" />
                  <p className="hidden md:block">Supprimer</p>
                </div>
              </div>
            ))}
          </div>
          <div
            onClick={() =>
              addTenant({
                ...initialTenant,
                id: tenantOnboardingInfos.tenants.length + 1,
                formIsOpen: false,
              })
            }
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

type GuarantorInfos = {
  name: string;
  logo: string;
  description: string;
};
function PrivateGuarantor({
  guarantorInfos,
}: {
  guarantorInfos: GuarantorInfos;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <div className="rounded-[13px] bg-white px-10 py-5">
        <Image
          src={guarantorInfos.logo}
          alt={`${guarantorInfos.name} logo`}
          className="w-32 sm:w-52"
        />
      </div>
      <Button
        onClick={() => {}}
        className="h-fit whitespace-nowrap rounded-full bg-[#0085FF] px-12 py-3 font-semibold text-white hover:bg-[#0085FF] hover:text-white"
      >
        Je découvre
      </Button>
    </div>
  );
}
