"use client";

import Image from "next/image";
import Link from "next/link";

import { UserSignUpForm } from "@/components/ui/custom/forms/auth/user-signup-form";
import { QuestionButton } from "@/components/ui/custom/buttons/question-button";

import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";
import OpenHouse from "@/public/images/open-house.png";
import React, { useState } from "react";
import { Profiles } from "@/services/client/profile-service";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function SignUpSecondStep({ referralCode }: { referralCode: string }) {
  const [isReferralSuccess, setIsReferralSuccess] = useState<boolean>(false);
  const [isSponsor, setIsSponsor] = useState<Profiles["Row"] | null>(null);
  let storedEmail: string;

  if (typeof window !== "undefined") {
    storedEmail = localStorage.getItem("currentEmail");
  }

  return (
    <>
      {isSponsor && isReferralSuccess && (
        <div className={"absolute left-0 right-0 top-10 z-50 flex items-center justify-center"}>
          <Alert className={"z-auto max-w-md border-pinkDK"}>
            <AlertTitle>Félicitations </AlertTitle>
            <AlertDescription>
              {"Vous avez été parrainé par "}
              {`${isSponsor.first_name} ${isSponsor.last_name}`}
              {", et serez bientôt contacté par un membre de notre équipe pour bénéficier de votre récompense."}
            </AlertDescription>
          </Alert>
        </div>
      )}

      <div className="container relative grid h-screen flex-col items-center bg-[#FAFAF9] text-blackDK md:justify-center lg:max-w-none lg:grid-cols-2 lg:px-0">
        <Link href="/" className="absolute left-2 top-5 flex h-8 shrink-0 items-center sm:left-5 sm:top-10">
          <Image src={DreamKeysMapPinLogo} alt="Map Pin Logo DreamKeys" className="w-14 sm:w-16" />
        </Link>
        <div className="py-20 md:py-10 lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 lg:w-[350px] xl:w-[570px]">
            <UserSignUpForm
              referralParam={referralCode}
              setIsReferralSuccess={setIsReferralSuccess}
              setIsSponsor={setIsSponsor}
              storedEmail={storedEmail}
            />

            <Link href="/sign-in" className="text-md text-center underline">
              J'ai déjà un compte
            </Link>
          </div>
        </div>
        <div className="relative hidden h-full flex-col bg-white p-10 text-blackDK dark:border-r lg:flex">
          <div className="flex items-center justify-end gap-4">
            <div className="flex items-center space-x-4">
              <QuestionButton />
            </div>
          </div>
          <Image src={OpenHouse} alt="Open house" className="mx-auto my-auto w-full xl:p-24" />
        </div>
      </div>
    </>
  );
}
