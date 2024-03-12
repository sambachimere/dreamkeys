'use client';

import { UserIcon, BuildingOfficeIcon } from '@heroicons/react/24/solid';

import { Separator } from '@/components/ui/custom/separator';
import { PhysicalPersonTenantForm } from '@/components/views/tenant/forms/physical-person-tenant-form';
import { CompanTenantForm } from './company-tenant-form';

import { TenantTypes } from '@/types/database/tenant/tenant-types';

import { cn } from '@/lib/utils';

import { useTenantOnboardingStore } from '@/stores/tenant-onboarding-store';

export function TenantInformationsForm({ className }: { className?: string }) {
  const [
    currentTenant,
    setCurrentTenant,
    tenantOnboardingInfos,
    setTenantOnboardingInfos,
  ] = useTenantOnboardingStore((state) => [
    state.currentTenant,
    state.setCurrentTenant,
    state.tenantOnboardingInfos,
    state.setTenantOnboardingInfos,
  ]);
  // console.log('currentTenant :', currentTenant);
  // console.log('tenantOnboardingInfos.tenants: ', tenantOnboardingInfos.tenants);

  function changeTenantType(tenantType: TenantTypes) {
    console.log('changeTenantType -> tenantType :', tenantType);
    // TODO: fix this
    setTenantOnboardingInfos((state) => {
      return {
        ...state,
        tenants: state.tenants.map((tenant) => {
          if (tenant.id === currentTenant.id) {
            return {
              ...tenant,
              tenant_type: tenantType,
            };
          }
          return tenant;
        }),
      };
    });
    setCurrentTenant({
      ...currentTenant,
      tenant_type: tenantType,
    });
  }

  return (
    <div className={cn('grid gap-6', className)}>
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight ">Je suis une</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div
          onClick={() => changeTenantType(TenantTypes.PERSON)}
          className={cn(
            'flex cursor-pointer items-center justify-center gap-4 rounded-[11px] border-[2px] bg-white p-[10px]',
            currentTenant.tenant_type === TenantTypes.PERSON
              ? 'border-blackDK text-blackDK font-semibold'
              : 'border-[#A8A8A8] text-[#A8A8A8]',
          )}
        >
          <UserIcon
            className={cn(
              'w-7 rounded-full border p-[3px]',
              currentTenant.tenant_type === TenantTypes.PERSON
                ? 'border-blackDK'
                : 'border-[#A8A8A8]',
            )}
          />
          Personne physique
        </div>
        <div
          onClick={() => changeTenantType(TenantTypes.COMPANY)}
          className={cn(
            'flex cursor-pointer items-center justify-center gap-4 rounded-[11px] border-[2px] bg-white p-[10px]',
            currentTenant.tenant_type === TenantTypes.COMPANY
              ? 'border-blackDK text-blackDK font-semibold'
              : 'border-[#A8A8A8] text-[#A8A8A8]',
          )}
        >
          <BuildingOfficeIcon
            className={cn(
              'w-7 rounded-full border p-[3px]',
              currentTenant.tenant_type === TenantTypes.COMPANY
                ? 'border-blackDK'
                : 'border-[#A8A8A8]',
            )}
          />
          Société
        </div>
      </div>

      <div className="py-2">
        <Separator />
      </div>

      {currentTenant.tenant_type === TenantTypes.PERSON ? (
        <PhysicalPersonTenantForm />
      ) : (
        <CompanTenantForm />
      )}
    </div>
  );
}
