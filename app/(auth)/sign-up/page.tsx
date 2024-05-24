import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { UserAuthForm } from "@/components/ui/custom/forms/auth/user-auth-form";
import { QuestionButton } from "@/components/ui/custom/buttons/question-button";

import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";
import AppartmentSearchOnMobile from "@/public/images/appartment-search-on-mobile.svg";
import { SPONSORSHIP_PARAMS } from "@/services/client/sponsorship-service";

export const metadata: Metadata = {
  title: "DreamKeys | Connexion",
  description: "Page de création de compte.",
};

interface AuthenticationProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function AuthenticationPage({ searchParams }: AuthenticationProps) {
  return (
    <>
      <div className="container relative grid h-screen flex-col items-center bg-[#FAFAF9] text-blackDK lg:max-w-none lg:grid-cols-2 lg:justify-center lg:px-0">
        <Link href="/" className="absolute left-2 top-5 flex h-8 shrink-0 items-center sm:left-5 sm:top-10">
          <Image src={DreamKeysMapPinLogo} alt="Map Pin Logo DreamKeys" className="w-14 sm:w-16" />
        </Link>
        <div className="mt-10 md:mt-0 lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 lg:w-[350px] xl:w-[570px]">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">Bienvenue sur Dreamkeys</h1>
            </div>
            <UserAuthForm referralParam={searchParams[SPONSORSHIP_PARAMS.REFERRAL_CODE] as string} />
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
          <Image src={AppartmentSearchOnMobile} alt="Auth Image" className="mx-auto my-auto w-full xl:p-24" />
        </div>
      </div>
    </>
  );
}
