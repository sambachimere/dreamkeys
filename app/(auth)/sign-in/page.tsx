import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { SignInForm } from "@/components/ui/custom/forms/auth/sign-in-form";
import { DemoAccessPanel } from "@/components/ui/custom/demo/demo-access-panel";
import { QuestionButton } from "@/components/ui/custom/buttons/question-button";

import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";

export const metadata: Metadata = {
  title: "DreamKeys | Connexion",
  description: "Connectez-vous ou explorez la démonstration interactive DreamKeys en 1 clic.",
};

export default function AuthenticationPage({ searchParams }: { searchParams: { message: string } }) {
  return (
    <div className="grid min-h-screen bg-[#F7F5F2] text-darkBlueDK lg:grid-cols-2">
      <div className="relative flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <Link href="/" className="absolute left-6 top-6 flex items-center gap-2 transition-opacity hover:opacity-80">
          <Image src={DreamKeysMapPinLogo} alt="Logo DreamKeys" className="w-9 sm:w-10" />
          <span className="text-lg font-bold tracking-tight text-darkBlueDK">DreamKeys</span>
        </Link>

        <div className="mx-auto w-full max-w-md space-y-6 pt-14 lg:pt-8">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Espace sécurisé</p>
            <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
              Connexion à votre espace
            </h1>
            <p className="text-sm text-slate-600">
              Explorez immédiatement la plateforme en mode démonstration ou connectez-vous avec votre compte.
            </p>
          </div>

          <DemoAccessPanel />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-stone-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#F7F5F2] px-3 font-medium text-slate-400">ou avec vos identifiants</span>
            </div>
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

      {/* Sticky 100vh right editorial panel so headline & bullets stay cleanly above the 720px fold */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-darkBlueDK p-12 text-white lg:sticky lg:top-0 lg:flex lg:h-screen">
        <Image
          src="/images/hero-paris-haussmann.jpg"
          alt="Appartement haussmannien géré par DreamKeys"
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
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">
            Plateforme tout-en-un · 3 rôles
          </p>
          <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-white xl:text-4xl">
            Une seule plateforme pour les propriétaires, les locataires et votre agence.
          </h2>
          <ul className="space-y-3 text-sm text-stone-200">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>Suivi financier en temps réel, quittances automatisées et fiscalité</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>Dossiers locataires vérifiés, candidatures en ligne et bail électronique</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>Back-office agence unifié : parc immobilier, dossiers et interventions</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
