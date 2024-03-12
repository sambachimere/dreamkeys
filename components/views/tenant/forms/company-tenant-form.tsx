'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';

import { useTenantOnboardingStore } from '@/stores/tenant-onboarding-store';

const formSchema = z.object({
  company_name: z.string(),
  rcs_number: z.string(),
  email: z.string(),
  phone_number: z.string(),
  additional_informations: z.string(),
});

export function CompanTenantForm({}) {
  const [currentTenant, tenantOnboardingInfos, setTenantOnboardingInfos] =
    useTenantOnboardingStore((state) => [
      state.currentTenant,
      state.tenantOnboardingInfos,
      state.setTenantOnboardingInfos,
    ]);
  // console.log('PhysicalPersonTenantForm -> currentTenant :', currentTenant);
  // console.log('PhysicalPersonTenantForm -> tenantOnboardingInfos.tenants: ', tenantOnboardingInfos.tenants);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {},
  });

  async function onSubmit(values: z.infer<typeof formSchema>, event: any) {
    event.preventDefault();
    console.log(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="company_name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="Nom de la société"
                    className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="rcs_number"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="Numéro RCS (optionnel)"
                    className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Adresse email"
                  className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone_number"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Numéro de téléphone"
                  className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="additional_informations"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md">
                Informations supplémentaires{' '}
                <span className="text-[#848484]">(optionnel)</span>
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Présentez-nous ce locataire et son projet de location ! (activité professionnelle, raisons de l’emménagement, etc.) DreamKeys accorde une grande importance au projet de vie de ses locataires."
                  className="text-md rounded-[11px] border border-[#A8A8A8] placeholder:text-[#9E9E9E]"
                  rows={5}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}
