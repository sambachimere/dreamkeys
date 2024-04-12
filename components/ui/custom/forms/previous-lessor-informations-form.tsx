"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { EMAIL_REGEX, PHONE_REGEX } from "@/lib/core/js-const";
import { PreviousLessor } from "@/types/database/tenant-file/previous-lessor";

const formSchema = z.object({
  fullname: z.string(),
  email: z.string().regex(EMAIL_REGEX),
  phone: z.string().regex(PHONE_REGEX),
});

export function PreviousLessorInformationsForm() {
  const { currentTenantFile, setCurrentTenantFile } = useOnboardingTenantStore();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullname: currentTenantFile.previous_lessor_fullname,
      email: currentTenantFile.previous_lessor_email,
      phone: currentTenantFile.previous_lessor_phone_number,
    },
    mode: "onBlur",
  });

  useEffect(() => {
    const _watchSubscription = form.watch((value) => {
      setCurrentTenantFile({
        ...currentTenantFile,
        previous_lessor_fullname: value.fullname,
        previous_lessor_email: value.email,
        previous_lessor_phone_number: value.phone,
      });

      console.log("[PreviousLessorInformationsForm] check form validity", checkFormValidity());
    });

    return () => {
      _watchSubscription.unsubscribe();
    };
  }, [form]);

  function checkFormValidity() {
    const { fullname, email, phone } = form.getValues();

    return Boolean(fullname) && Boolean(email?.match(EMAIL_REGEX)) && Boolean(phone?.match(PHONE_REGEX));
  }

  return (
    <div className="">
      <div className="border-egBlack rounded-[24px] border-[3px] border-[#231F20] bg-[#F7F7F7] p-5">
        <Form {...form}>
          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="fullname"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">
                      {currentTenantFile.previous_lessor_type === PreviousLessor.AGENCY
                        ? "Nom de l'agence"
                        : "Prénom et Nom"}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder={
                          currentTenantFile.previous_lessor_type === PreviousLessor.AGENCY
                            ? "Nom de l'agence"
                            : "Claire Dupont"
                        }
                        className="border-white placeholder:text-[#C2C2C2]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Adresse email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="claire@mail.com"
                        className="border-white placeholder:text-[#C2C2C2]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Téléphone</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Numéro de téléphone"
                        className="border-white placeholder:text-[#C2C2C2]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
