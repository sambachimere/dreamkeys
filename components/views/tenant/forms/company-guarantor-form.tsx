"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/custom/separator";

import { EMAIL_REGEX, PHONE_REGEX } from "@/lib/core/js-const";
import { useEffect, useMemo } from "react";
import {
  GUARANTOR_TENANT_INDEX_TMP_ID_PREFIX,
  useOnboardingTenantStore,
} from "@/stores/onboarding/onboarding-tenant-store";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { t } from "i18next";
import { TenantTypes } from "@/types/database/tenant/tenant-types";

const formSchema = z.object({
  company_name: z.string().min(1, { message: "Ce champ est requis" }),
  rcs_number: z.string().min(1, { message: "Ce champ est requis" }),
  email: z.string().regex(EMAIL_REGEX, { message: "E-mail invalide" }).min(1, { message: "Ce champ est requis" }),
  phone_number: z
    .string()
    .regex(PHONE_REGEX, { message: "Numéro de téléphone invalide" })
    .min(1, { message: "Ce champ est requis" }),
  additional_informations: z.string().min(1, { message: "Ce champ est requis" }),
});

export function CompanyGuarantorForm({}) {
  const { currentTenants, currentGuarantors, selectedGuarantorIndex, setSelectedGuarantor, setIsValidForNextStep } =
    useOnboardingTenantStore();

  const currentSelectedGuarantor = useMemo(() => {
    return currentGuarantors[selectedGuarantorIndex];
  }, [currentGuarantors, selectedGuarantorIndex, currentGuarantors[selectedGuarantorIndex]]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      company_name: currentSelectedGuarantor.company_name,
      rcs_number: currentSelectedGuarantor.rcs_number,
      email: currentSelectedGuarantor.email,
      phone_number: currentSelectedGuarantor.phone_number,
      additional_informations: currentSelectedGuarantor.additional_informations,
    },
  });

  useEffect(() => {
    const _watchSubscription = form.watch((values) => {
      setSelectedGuarantor({
        ...currentSelectedGuarantor,
        company_name: values.company_name,
        rcs_number: values.rcs_number,
        email: values.email,
        phone_number: values.phone_number,
        additional_informations: values.additional_informations,
      });
    });

    return () => {
      _watchSubscription.unsubscribe();
    };
  }, [form, currentSelectedGuarantor]);

  useEffect(() => {
    console.log("[CompanyGuarantorForm] check form validity", checkFormValidity());
    if (checkFormValidity()) {
      setIsValidForNextStep(true);
    } else {
      setIsValidForNextStep(false);
    }
  }, [currentSelectedGuarantor]);

  function checkFormValidity() {
    const { company_name, email, phone_number } = currentSelectedGuarantor;

    console.log({
      company_name: Boolean(company_name),
      email: Boolean(email?.match(EMAIL_REGEX)),
      phone_number: Boolean(phone_number?.match(PHONE_REGEX)),
    });

    return Boolean(company_name) && Boolean(email?.match(EMAIL_REGEX)) && Boolean(phone_number?.match(PHONE_REGEX));
  }

  return (
    <Form {...form}>
      <form className="space-y-4">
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
        <div>
          <p className="text-md mb-2 font-semibold">Locataire(s) dont la société se porte garante :</p>
          <Select
            name="guarantor_tenant_id"
            value={currentSelectedGuarantor.tenant_id}
            onValueChange={(value) =>
              setSelectedGuarantor({
                ...currentSelectedGuarantor,
                tenant_id: value,
              })
            }
          >
            <SelectTrigger className="text-md rounded-[11px] border border-[#A8A8A8] py-6">
              <SelectValue placeholder="Sélectionnez un locataire" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Sélectionnez un locataire</SelectLabel>

                {currentTenants.map((currentTenant, index) => (
                  <SelectItem
                    key={`guarantors_tenant_${currentTenant.tenant_id}`}
                    value={`${GUARANTOR_TENANT_INDEX_TMP_ID_PREFIX}${index}`}
                  >
                    {currentTenant.tenant_type === TenantTypes.COMPANY
                      ? `${currentTenant.company_name}`
                      : `${currentTenant.firstname} ${currentTenant.lastname}`}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="py-2">
          <Separator />
        </div>
        <FormField
          control={form.control}
          name="additional_informations"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-md font-semibold">
                Informations supplémentaires <span className="text-[#848484]">(optionnel)</span>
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
