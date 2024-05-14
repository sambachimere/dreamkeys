"use client";

import React, { HTMLAttributes, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Icons } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Checkbox } from "@/components/ui/checkbox";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { createClient } from "@/lib/supabase/client";
import { UserTypes } from "@/types/database/user-types";
import toast from "react-hot-toast";
import { EMAIL_REGEX, PHONE_REGEX } from "@/lib/core/js-const";
import { SPONSORSHIP_PARAMS, sponsorshipService } from "@/services/client/sponsorship-service";
import { Profiles } from "@/services/client/profile-service";

const formSchema = z.object({
  firstname: z.string().min(1, { message: "Ce champ est requis" }),
  lastname: z.string().min(1, { message: "Ce champ est requis" }),
  phoneNumber: z.string().regex(PHONE_REGEX, { message: "Numéro de téléphone invalide" }),
  email: z.string().regex(EMAIL_REGEX, { message: "E-mail invalide" }).min(1, { message: "Ce champ est requis" }),
  password: z.string().min(8, { message: "Le mot de passe doit contenir au moins 8 caractères" }),
});

interface UserSignUpFormProps extends HTMLAttributes<HTMLDivElement> {
  setIsReferralSuccess: React.Dispatch<React.SetStateAction<boolean>>;
  setIsSponsor: React.Dispatch<React.SetStateAction<Profiles["Row"]>>;
  storedEmail: string;
}

const supabase = createClient();

export function UserSignUpForm({
  className,
  setIsReferralSuccess,
  setIsSponsor,
  storedEmail,
  ...props
}: UserSignUpFormProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const referralParam = searchParams.get(SPONSORSHIP_PARAMS.REFERRAL_CODE);
  const router = useRouter();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isTenant, setIsTenant] = useState(true);
  const [isConditionAccepted, setIsConditionAccepted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      phoneNumber: "",
      email: storedEmail || "",
      password: "",
    },
    mode: "onChange",
  });

  const isFormValid = useMemo(() => {
    const { firstname, lastname, phoneNumber, email, password } = form.getValues();

    return (
      !isLoading &&
      isConditionAccepted &&
      Boolean(firstname) &&
      Boolean(lastname) &&
      Boolean(phoneNumber.match(PHONE_REGEX)) &&
      Boolean(email.match(EMAIL_REGEX)) &&
      Boolean(password)
    );
  }, [isLoading, isConditionAccepted, form]);

  async function onSignUpSubmit(values: z.infer<typeof formSchema>) {
    if (pathname === "/sign-up") {
      router.push("/sign-up/next");
    }

    const validReferralCode = await sponsorshipService.createReferralCode(values.firstname);
    const sponsor = await sponsorshipService.getSponsorByReferralCode(referralParam);

    if (sponsor) {
      setIsSponsor(sponsor);
    }

    console.log({
      data: {
        email: values.email,
        first_name: values.firstname,
        last_name: values.lastname,
        phone_number: values.phoneNumber,
        type: isTenant ? UserTypes.TENANT : UserTypes.OWNER,
        referral_code: validReferralCode,
        sponsor_id: referralParam ? sponsor.profile_id : null,
      },
    });

    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
        data: {
          email: values.email,
          first_name: values.firstname,
          last_name: values.lastname,
          phone_number: values.phoneNumber,
          type: isTenant ? UserTypes.TENANT : UserTypes.OWNER,
          referral_code: validReferralCode,
          sponsor_id: referralParam ? sponsor.profile_id : null,
        },
      },
    });

    console.log({ data });

    if (error) {
      toast.error("Une erreur est survenue lors de la creation du compte. Veuillez réessayer plus tard.");
      console.error("[onSignUpSubmit] Error", error);
      return;
    }

    if (data) {
      localStorage.removeItem("currentEmail");
      if (sponsor) {
        await sponsorshipService.add(data.user, sponsor.referral_code);
        setIsReferralSuccess(true);
      }

      await new Promise((resolve) => setTimeout(resolve, 3000));
      router.push("/user");
    }
  }

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSignUpSubmit)}>
          <div className="grid gap-6">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-2xl font-semibold tracking-tight ">Je suis un</h1>
            </div>
            {/* <div className="flex items-center gap-2"> */}
            <div className="grid grid-cols-2 gap-4">
              <div
                onClick={() => setIsTenant(true)}
                className={cn(
                  "cursor-pointer rounded-[11px] border-[2px] bg-white p-3 text-center",
                  isTenant ? "border-blackDK font-semibold text-blackDK" : "border-[#A8A8A8] text-[#A8A8A8]",
                )}
              >
                Locataire
              </div>
              <div
                onClick={() => setIsTenant(false)}
                className={cn(
                  "cursor-pointer rounded-[11px] border-[2px] bg-white p-3 text-center",
                  isTenant ? "border-[#A8A8A8] text-[#A8A8A8]" : "border-blackDK font-semibold text-blackDK",
                )}
              >
                Propriétaire
              </div>
            </div>

            <div className="h-[1px] w-full bg-[#848484]" />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstname"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        id="firstname"
                        placeholder="Prénom"
                        type="text"
                        autoCorrect="off"
                        disabled={isLoading}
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
                name="lastname"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        id="lastname"
                        placeholder="Nom"
                        type="text"
                        autoCorrect="off"
                        disabled={isLoading}
                        className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-1">
              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        id="phoneNumber"
                        placeholder="Numéro de téléphone"
                        type="text"
                        autoCapitalize="none"
                        autoCorrect="off"
                        disabled={isLoading}
                        className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-1">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        id="email"
                        placeholder="Adresse email"
                        type="email"
                        autoCapitalize="none"
                        autoCorrect="off"
                        disabled={isLoading}
                        className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-1">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        id="password"
                        placeholder="Mot de passe"
                        type="password"
                        autoCapitalize="none"
                        autoCorrect="off"
                        disabled={isLoading}
                        className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="partners_special_offers"
                className="h-5 w-5 border-[#848484] data-[state=checked]:bg-pinkDK data-[state=checked]:text-primary-foreground md:h-6 md:w-6"
              />
              <label
                htmlFor="partners_special_offers"
                className="text-md font-light leading-none text-[#9E9E9E] peer-disabled:cursor-not-allowed peer-disabled:opacity-70 md:text-lg"
              >
                Je m'abonne aux bons plans partenaires
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={isConditionAccepted}
                onCheckedChange={(e: boolean) => setIsConditionAccepted(e)}
                className="h-5 w-5 border-[#848484] data-[state=checked]:bg-pinkDK data-[state=checked]:text-primary-foreground md:h-6 md:w-6"
              />
              <label
                htmlFor="terms"
                className="text-md font-light leading-none text-[#9E9E9E] peer-disabled:cursor-not-allowed peer-disabled:opacity-70 md:text-lg"
              >
                J'accepte les{" "}
                <a target="_blank" href="/conditions-generales-utilisation" className="text-pinkDK underline">
                  conditions d'utilisation
                </a>
              </label>
            </div>

            <Button
              disabled={!isFormValid}
              className="text-md rounded-[11px] bg-pinkDK py-6 hover:bg-pinkDK"
              type="submit"
            >
              {isLoading && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
              Créer un compte
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
