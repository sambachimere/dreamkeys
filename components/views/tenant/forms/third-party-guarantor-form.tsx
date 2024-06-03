"use client";

import { useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import * as z from "zod";

import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/custom/separator";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { GUARANTOR_TENANT_INDEX_TMP_ID_PREFIX, useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { GuarantorThirdParties } from "@/types/database/guarantor/guarantor-third-parties";
import { TenantTypes } from "@/types/database/tenant/tenant-types";

const formSchema = z.object({
  thirdparty_name: z.string().min(1, { message: "Ce champ est requis" }),
  contract_ref: z.string().min(1, { message: "Ce champ est requis" }),
  additional_informations: z.string().min(1, { message: "Ce champ est requis" }),
});

export function ThirdPartyGuarantorForm({}) {
  const { t } = useTranslation();

  const { currentTenants, currentGuarantors, selectedGuarantorIndex, setSelectedGuarantor, setIsValidForNextStep } =
    useOnboardingTenantStore();

  const currentSelectedGuarantor = useMemo(() => {
    return currentGuarantors[selectedGuarantorIndex];
  }, [currentGuarantors, selectedGuarantorIndex, currentGuarantors[selectedGuarantorIndex]]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      thirdparty_name: currentSelectedGuarantor.thirdparty_name,
      contract_ref: currentSelectedGuarantor.contract_ref,
      additional_informations: currentSelectedGuarantor.additional_informations,
    },
  });

  useEffect(() => {
    const _watchSubscription = form.watch((values) => {
      setSelectedGuarantor({
        ...currentSelectedGuarantor,
        thirdparty_name: values.thirdparty_name,
        contract_ref: values.contract_ref,
        additional_informations: values.additional_informations,
      });
    });

    return () => {
      _watchSubscription.unsubscribe();
    };
  }, [form, currentSelectedGuarantor]);

  useEffect(() => {
    console.log("[ThirdPartyGuarantorForm] check form validity", checkFormValidity());
    if (checkFormValidity()) {
      setIsValidForNextStep(true);
    } else {
      setIsValidForNextStep(false);
    }
  }, [currentSelectedGuarantor]);

  function checkFormValidity() {
    const { thirdparty_name, contract_ref, tenant_id } = currentSelectedGuarantor;

    console.log({
      thirdparty_name: Boolean(thirdparty_name),
      contract_ref: Boolean(contract_ref),
      tenant_id: Boolean(tenant_id),
    });

    return (
      Boolean(thirdparty_name) && //
      Boolean(contract_ref) &&
      Boolean(tenant_id)
    );
  }

  return (
    <Form {...form}>
      <form className="space-y-4">
        <Select
          name="thirdparty_name"
          value={currentSelectedGuarantor.thirdparty_name}
          onValueChange={(value) =>
            setSelectedGuarantor({
              ...currentSelectedGuarantor,
              thirdparty_name: value,
            })
          }
        >
          <SelectTrigger className="text-md rounded-[11px] border border-[#A8A8A8] py-6">
            <SelectValue placeholder="Sélectionnez un garant privé" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Sélectionnez un garant privé</SelectLabel>

              {Object.keys(GuarantorThirdParties).map((key) => (
                <SelectItem key={key} value={key}>
                  {t(`_GuarantorThirdParties_${key}`)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <FormField
          control={form.control}
          name="contract_ref"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Référence du contrat"
                  className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          <p className="text-md mb-2 font-semibold">Locataire(s) dont le garant privé se porte garant :</p>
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
