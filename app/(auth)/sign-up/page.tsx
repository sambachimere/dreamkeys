import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { UserAuthForm } from "@/components/ui/custom/forms/auth/user-auth-form";
import { QuestionButton } from "@/components/ui/custom/buttons/question-button";

import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";
import { SPONSORSHIP_PARAMS } from "@/services/client/sponsorship-service";

export const metadata: Metadata = {
  title: "DreamKeys | Créer un compte",
  description: "Créez votre compte DreamKeys pour candidater en un clic ou confier la gestion de votre bien.",
};

interface SignUpProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default function SignUpPage({ searchParams }: SignUpProps) {
  return (
    <div className="grid min-h-screen bg-[#F7F5F2] text-darkBlueDK lg:grid-cols-2">
      <div className="relative flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <Link href="/" className="absolute left-6 top-6 flex items-center gap-2 transition-opacity hover:opacity-80">
          <Image src={DreamKeysMapPinLogo} alt="Logo DreamKeys" className="w-9 sm:w-10" />
          <span className="text-lg font-bold tracking-tight text-darkBlueDK">DreamKeys</span>
        </Link>

        <div className="mx-auto w-full max-w-md space-y-6 pt-14 lg:pt-8">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
              Bienvenue sur DreamKeys
            </h1>
            <p className="text-sm text-slate-600">
              Créez votre espace personnel en moins d&apos;une minute ou{" "}
              <Link href="/sign-in" className="font-semibold text-pinkDK underline-offset-4 hover:underline">
                essayez la démo en 1 clic
              </Link>
              .
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-surface">
            <UserAuthForm referralParam={searchParams[SPONSORSHIP_PARAMS.REFERRAL_CODE] as string} />
          </div>

          <p className="text-center text-sm text-slate-600">
            Vous avez déjà un compte&nbsp;?{" "}
            <Link href="/sign-in" className="font-semibold text-pinkDK underline-offset-4 hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>

      <div className="relative hidden flex-col justify-between overflow-hidden bg-darkBlueDK p-12 text-white lg:sticky lg:top-0 lg:flex lg:h-screen">
        <Image
          src="/images/paris-facade-agency.jpg"
          alt="Immeuble résidentiel haussmannien géré par DreamKeys"
          fill
          priority
          sizes="50vw"
          className="object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-darkBlueDK via-darkBlueDK/75 to-darkBlueDK/50"
        />

        <div className="relative z-10 flex items-center justify-end">
          <QuestionButton />
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-white xl:text-4xl">
            Une expérience immobilière transparente du premier clic jusqu&apos;aux clés.
          </h2>
          <ul className="divide-y divide-white/10 border-y border-white/10 text-sm text-stone-200">
            <li className="py-3">Dossier locatif unique chiffré et réutilisable sur chaque annonce</li>
            <li className="py-3">Gestion locative complète dès 3,9&nbsp;% TTC sans engagement</li>
            <li className="py-3">Signature électronique du bail et suivi des interventions 7j/7</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
