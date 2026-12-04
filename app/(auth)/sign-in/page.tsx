import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SignInForm } from "@/components/ui/custom/forms/auth/sign-in-form";
import { QuestionButton } from "@/components/ui/custom/buttons/question-button";

import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";
import AppartmentSearchOnMobile from "@/public/images/appartment-search-on-mobile.svg";

export const metadata: Metadata = {
  title: "DreamKeys | Connexion",
  description: "Page de connexion.",
};

export default function AuthenticationPage({ searchParams }: { searchParams: { message: string } }) {
  return (
    <div className="grid min-h-screen bg-[#FAF9F7] text-darkBlueDK lg:grid-cols-2">
      <div className="relative flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <Link href="/" className="absolute left-6 top-6 flex items-center gap-2 transition-opacity hover:opacity-80">
          <Image src={DreamKeysMapPinLogo} alt="Logo DreamKeys" className="w-11 sm:w-12" />
          <span className="text-lg font-bold tracking-tight text-darkBlueDK">DreamKeys</span>
        </Link>

        <div className="mx-auto w-full max-w-md space-y-6 pt-12 lg:pt-0">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl">
              Connexion à votre espace
            </h1>
            <p className="text-sm text-slate-600">
              Accédez à votre tableau de bord propriétaire ou locataire DreamKeys.
            </p>
          </div>

          <SignInForm searchParams={searchParams} />

          <p className="text-center text-sm text-slate-600">
            Pas encore de compte ?{" "}
            <Link href="/sign-up" className="font-semibold text-pinkDK underline-offset-4 hover:underline">
              Créer un compte
            </Link>
          </p>
        </div>
      </div>

      <div className="relative hidden flex-col justify-between border-l border-slate-200/70 bg-white p-10 lg:flex">
        <div className="flex items-center justify-end">
          <QuestionButton />
        </div>
        <div className="mx-auto my-auto max-w-lg text-center">
          <Image src={AppartmentSearchOnMobile} alt="Application mobile DreamKeys" className="mx-auto w-full max-w-md" />
          <p className="mt-6 text-base font-semibold text-darkBlueDK">
            La gestion locative et la recherche d&apos;appartement, 100 % en ligne.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Suivi des candidatures, baux électroniques, loyers et interventions en temps réel.
          </p>
        </div>
        <div />
      </div>
    </div>
  );
}
