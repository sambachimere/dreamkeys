"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import * as z from "zod";

import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/custom/separator";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useMemo } from "react";
import { EMAIL_REGEX, PHONE_REGEX } from "@/lib/core/js-const";
import { GUARANTOR_TENANT_INDEX_TMP_ID_PREFIX, useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProfessionalSituations } from "@/types/database/professional-situations";
import { useTranslation } from "react-i18next";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

import { CustomCalendar } from "@/components/ui/custom/custom-calendar/custom-calendar";
import { TenantTypes } from "@/types/database/tenant/tenant-types";

const formSchema = z.object({
  first_name: z.string().min(1, { message: "Ce champ est requis" }),
  last_name: z.string().min(1, { message: "Ce champ est requis" }),
  email: z.string().regex(EMAIL_REGEX, { message: "E-mail invalide" }).min(1, { message: "Ce champ est requis" }),
  phone_number: z
    .string()
    .regex(PHONE_REGEX, { message: "Numéro de téléphone invalide" })
    .min(1, { message: "Ce champ est requis" }),
  professional_situation: z.string().min(1, { message: "Ce champ est requis" }),
  job_start_date: z.string(),
  salary: z.string().regex(/^\d+$/).min(1, { message: "Ce champ est requis" }),
  job_title: z.string().min(1, { message: "Ce champ est requis" }),
  company_name: z.string().min(1, { message: "Ce champ est requis" }),
  additional_informations: z.string().min(1, { message: "Ce champ est requis" }),
});

export function PhysicalPersonGuarantorForm({}) {
  const { t } = useTranslation();
  const { currentTenants, currentGuarantors, selectedGuarantorIndex, setSelectedGuarantor, setIsValidForNextStep } =
    useOnboardingTenantStore();

  const currentSelectedGuarantor = useMemo(() => {
    return currentGuarantors[selectedGuarantorIndex];
  }, [currentGuarantors, selectedGuarantorIndex, currentGuarantors[selectedGuarantorIndex]]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_name: currentSelectedGuarantor.firstname,
      last_name: currentSelectedGuarantor.lastname,
      email: currentSelectedGuarantor.email,
      phone_number: currentSelectedGuarantor.phone_number,
      professional_situation: currentSelectedGuarantor.professional_situation,
      job_start_date: currentSelectedGuarantor.job_start_date || null,
      salary: String(currentSelectedGuarantor.salary),
      job_title: currentSelectedGuarantor.job_title,
      company_name: currentSelectedGuarantor.company_name,
      additional_informations: currentSelectedGuarantor.additional_informations,
    },
    mode: "onBlur",
  });

  useEffect(() => {
    const _watchSubscription = form.watch((values) => {
      setSelectedGuarantor({
        ...currentSelectedGuarantor,
        firstname: values.first_name,
        lastname: values.last_name,
        email: values.email,
        phone_number: values.phone_number,
        // professional_situation: values.professional_situation, // * custom handling
        job_start_date: values.job_start_date || null,
        salary: Number(values.salary),
        job_title: values.job_title,
        company_name: values.company_name,
        additional_informations: values.additional_informations,
      });
    });

    return () => {
      _watchSubscription.unsubscribe();
    };
  }, [form, currentSelectedGuarantor]);

  useEffect(() => {
    console.log("[PhysicalPersonGuarantorForm] check form validity", checkFormValidity());
    if (checkFormValidity()) {
      setIsValidForNextStep(true);
    } else {
      setIsValidForNextStep(false);
    }
  }, [currentSelectedGuarantor]);

  function checkFormValidity() {
    const { firstname, lastname, email, phone_number, job_start_date, salary, job_title, company_name } =
      currentSelectedGuarantor;

    console.log({
      firstname: Boolean(firstname),
      lastname: Boolean(lastname),
      email: Boolean(email?.match(EMAIL_REGEX)),
      phone_number: Boolean(phone_number?.match(PHONE_REGEX)),
      job_start_date: Boolean(job_start_date),
      salary: Boolean(salary),
      job_title: Boolean(job_title),
      company_name: Boolean(company_name),
    });

    return (
      Boolean(firstname) &&
      Boolean(lastname) &&
      Boolean(email?.match(EMAIL_REGEX)) &&
      Boolean(phone_number?.match(PHONE_REGEX)) &&
      Boolean(job_start_date) &&
      Boolean(salary) &&
      Boolean(job_title) &&
      Boolean(company_name)
    );
  }

  return (
    <Form {...form}>
      <form className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="first_name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="Prénom"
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
            name="last_name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    placeholder="Nom"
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
          <p className="text-md mb-2 font-semibold">Locataire(s) dont la personne se porte garant :</p>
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

        <Select
          name="professional_situation"
          value={currentSelectedGuarantor.professional_situation}
          onValueChange={(value) =>
            setSelectedGuarantor({
              ...currentSelectedGuarantor,
              professional_situation: value,
            })
          }
        >
          <SelectTrigger className="text-md rounded-[11px] border border-[#A8A8A8] py-6">
            <SelectValue placeholder="Situation professionnelle" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Sélectionnez votre situation professionnelle</SelectLabel>

              {Object.keys(ProfessionalSituations).map((key) => (
                <SelectItem key={key} value={key}>
                  {t(`_ProfessionalSituations_${key}`)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <FormField
          control={form.control}
          name="job_start_date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel className="text-md font-semibold">Dans le poste actuel depuis le</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "text-md flex w-full justify-between rounded-[11px] border border-[#A8A8A8] py-6 text-left font-normal placeholder:text-[#9E9E9E]",
                        !field.value && "text-muted-foreground",
                      )}
                    >
                      {field.value ? (
                        format(new Date(field.value), "PPP", { locale: fr })
                      ) : (
                        <span>Selectionner une date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CustomCalendar
                    mode="single"
                    captionLayout="dropdown-buttons"
                    selected={new Date(field.value)}
                    onSelect={(date) => field.onChange(date.toISOString())}
                    disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                    fromYear={1900}
                    toYear={2101}
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="salary"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Revenu net mensuel (€/mois"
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
          name="job_title"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input
                  placeholder="Intitulé du poste"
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
