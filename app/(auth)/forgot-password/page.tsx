import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { UserForgotPasswordForm } from "@/components/ui/custom/forms/auth/user-forgot-password-form";
import { QuestionButton } from "@/components/ui/custom/buttons/question-button";

import DreamKeysMapPinLogo from "@/public/logos/dreamkeys-map-pin.svg";

export const metadata: Metadata = {
  title: "DreamKeys | Mot de passe oublié",
  description: "Réinitialisez l'accès à votre compte DreamKeys en toute sécurité.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="grid min-h-screen bg-[#F7F5F2] text-darkBlueDK lg:grid-cols-2">
      <div className="relative flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <Link href="/" className="absolute left-6 top-6 flex items-center gap-2 transition-opacity hover:opacity-80">
          <Image src={DreamKeysMapPinLogo} alt="Logo DreamKeys" className="w-9 sm:w-10" />
          <span className="text-lg font-bold tracking-tight text-darkBlueDK">DreamKeys</span>
        </Link>

        <div className="mx-auto w-full max-w-md space-y-6 pt-14 lg:pt-8">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Récupération d&apos;accès</p>
            <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
              Mot de passe oublié ?
            </h1>
            <p className="text-sm text-slate-600">
              Indiquez votre adresse e-mail pour recevoir un lien sécurisé de réinitialisation.
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-surface">
            <UserForgotPasswordForm />
          </div>

          <p className="text-center text-sm text-slate-600">
            <Link href="/sign-in" className="font-semibold text-darkBlueDK underline-offset-4 hover:text-pinkDK hover:underline">
              Revenir à la page de connexion
            </Link>
          </p>
        </div>
      </div>

      <div className="relative hidden flex-col justify-between overflow-hidden bg-darkBlueDK p-12 text-white lg:sticky lg:top-0 lg:flex lg:h-screen">
        <Image
          src="/images/hero-paris-haussmann.jpg"
          alt="Intérieur haussmannien géré par DreamKeys"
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
        <div className="relative z-10 max-w-lg space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Sécurité &amp; confidentialité</p>
          <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-white">
            Vos documents et données personnelles restent protégés en permanence.
          </h2>
        </div>
      </div>
    </div>
  );
}
