import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

import { RentalCompositions } from '@/types/database/tenant-file/rental-compositions';
import { PreferedMoveInTimescopes } from '@/types/database/tenant-file/prefered-move-in-timescopes';
import { PreviousLessor } from '@/types/database/tenant-file/previous-lessor';
import { TenantTypes } from '@/types/database/tenant/tenant-types';

export type TenantInfos = {
  id: number;
  formIsOpen: boolean;
  tenant_type: string;
  firstname: string;
  lastname: string;
  email: string;
  phone_number: string;
  professional_situation: string;
  job_start_date: string;
  salary: number;
  job_title: string;
  company_name: string;
  additional_informations: string;
  rcs_number: string;
};

export type TenantOnboardingState = {
  currentTenant: TenantInfos;
  tenantOnboardingInfos: {
    rental_composition: string;
    prefered_move_in_timescope: string;
    previous_lessor_type: string;
    tenants: TenantInfos[];
  };
};
export type TenantOnboardingActions = {
  setCurrentTenant: (tenant: TenantInfos) => void;
  setTenantOnboardingInfos: (infos) => void;
  addTenant: (newTenant: TenantInfos) => void;
  removeTenant: (tenantId: number) => void;
  toggleTenantForm: (tenantId: number) => void;
};
export type TenantOnboardingActionsStore = TenantOnboardingState &
  TenantOnboardingActions;

export const initialTenant = {
  id: 1,
  formIsOpen: true,
  tenant_type: TenantTypes.PERSON,
  firstname: '',
  lastname: '',
  email: '',
  phone_number: '',
  professional_situation: '',
  job_start_date: null,
  salary: 2000,
  job_title: '',
  company_name: '',
  additional_informations: '',
  rcs_number: '',
};
const initialTenantOnboardingState: TenantOnboardingState = {
  currentTenant: initialTenant,
  tenantOnboardingInfos: {
    rental_composition: RentalCompositions.SINGLE_TENANT,
    prefered_move_in_timescope: PreferedMoveInTimescopes.NOW,
    previous_lessor_type: PreviousLessor.RELATIVE,
    tenants: [initialTenant],
  },
};
export const useTenantOnboardingStore = create<TenantOnboardingActionsStore>()(
  devtools(
    (set, get) => ({
      // State
      ...initialTenantOnboardingState,

      // Actions
      setCurrentTenant: (tenant) => set({ currentTenant: tenant }),
      setTenantOnboardingInfos: (infos) =>
        set((state) => ({
          tenantOnboardingInfos: {
            ...state.tenantOnboardingInfos,
            ...infos,
          },
        })),
      addTenant: (newTenant: TenantInfos) =>
        set((state) => ({
          tenantOnboardingInfos: {
            ...state.tenantOnboardingInfos,
            tenants: [...state.tenantOnboardingInfos.tenants, newTenant],
          },
        })),
      removeTenant: (tenantId) =>
        set((state) => ({
          tenantOnboardingInfos: {
            ...state.tenantOnboardingInfos,
            tenants: state.tenantOnboardingInfos.tenants.filter(
              (tenant) => tenant.id !== tenantId,
            ),
          },
        })),
      toggleTenantForm: (tenantId) =>
        set((state) => {
          const updatedTenants = state.tenantOnboardingInfos.tenants.map(
            (tenant) =>
              tenant.id === tenantId
                ? { ...tenant, formIsOpen: !tenant.formIsOpen }
                : tenant,
          );
          const currentTenant =
            updatedTenants.find((tenant) => tenant.id === tenantId) ??
            state.currentTenant;
          return {
            tenantOnboardingInfos: {
              ...state.tenantOnboardingInfos,
              tenants: updatedTenants,
            },
            currentTenant,
          };
        }),
    }),
    {
      name: 'TenantOnboardingStore',
      store: 'TenantOnboardingStore',
    },
  ),
);
