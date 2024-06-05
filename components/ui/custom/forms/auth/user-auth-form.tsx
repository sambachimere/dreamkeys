"use client";

import { ChangeEvent, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Icons } from "@/components/ui/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import GoogleG from "@/public/logos/google-g.png";
import { usePathname } from "next/navigation";
import { PasswordInput } from "@/components/ui/custom/forms/password-input";
import { signInAction } from "@/app/(auth)/actions";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { AuthenticationStatuses } from "@/types/auth-types";
import { createClient } from "@/lib/supabase/client";
import { SponsorshipService } from "@/services/client/sponsorship-service";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {
  referralParam?: string | null;
}

export function UserAuthForm({ className, referralParam, ...props }: UserAuthFormProps) {
  const [email, setEmail] = useState<string>("");
  const [isSigningUp, setIsSigningUp] = useState(false);

  const supabase = createClient();
  const [state, formAction] = useFormState(signInAction, {});
  const { pending } = useFormStatus();
  const pathname = usePathname();

  const [isLoading, setIsLoading] = useState(false);

  const signInPage = pathname === "/sign-in";

  function displayError() {
    if (state === AuthenticationStatuses.SIGN_IN_ERROR) {
      return (
        <div className="flex h-8 items-end justify-center space-x-1">
          <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
          <p aria-live="polite" className="text-sm text-red-500">
            Email ou mot de passe incorrect
          </p>
        </div>
      );
    } else if (state === AuthenticationStatuses.TO_BE_DELETED) {
      return (
        <div className="flex h-8 items-end justify-center space-x-1">
          <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
          <p aria-live="polite" className="text-sm text-red-500">
            Votre compte a été supprimé. Veuillez nous contacter pour plus d'informations.
          </p>
        </div>
      );
    } else {
      return null;
    }
  }

  async function signInWithGoogle() {
    setIsLoading(true);
    console.log("signInWithGoogle", {
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback`,
        /* data: {
					 referral_code: sponsorshipService.createReferralCode(),
					 mentor_id: sponsorshipService.getSponsorId(props.referralParam)
				 }*/
      },
    });

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error("Sign-in with Google, error", error);
    }

    console.log("Sign-in with Google, data", data);
    setIsLoading(false);
  }

  async function signInWithFacebook() {
    // setIsLoading(true);
  }

  async function signInWithApple() {
    // setIsLoading(true);
  }

  const handleClickStoredEmail = () => {
    console.log({ email });
    localStorage.setItem("currentEmail", email);
    setIsSigningUp(true);
  };

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <form action={formAction}>
        <div className="grid gap-2">
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="email">
              Adresse email
            </Label>
            <Input
              onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              id="email"
              name="email"
              placeholder="Adresse email"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={pending}
              required
              className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
            />
          </div>
          {signInPage ? (
            <div className="grid gap-1">
              <Label className="sr-only" htmlFor="email">
                Password
              </Label>
              <PasswordInput
                id="password"
                name="password"
                placeholder="Mot de passe"
                type="password"
                disabled={pending}
                required
                className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
              />
            </div>
          ) : null}
          {signInPage && (
            <Button disabled={pending} className="text-md rounded-[11px] bg-pinkDK py-6 hover:bg-pinkDK">
              {pending ? <Icons.spinner className="mr-2 h-4 w-4 animate-spin" /> : null}
              Se connecter
            </Button>
          )}
          {pathname === "/sign-up" && (
            <Link
              onClick={() => handleClickStoredEmail()}
              href={referralParam ? `/sign-up/next?referral-code=${referralParam}` : "/sign-up/next"}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "text-md rounded-[11px] bg-pinkDK py-6 text-white hover:bg-pinkDK hover:text-white",
              )}
            >
              {isSigningUp ? <Icons.spinner className="mr-2 h-4 w-4 animate-spin" /> : null}
              Créer un compte
            </Link>
          )}
          {displayError()}
          {signInPage ? (
            <Link href="/forgot-password" className="text-md text-center underline">
              Mot de passe oublié ?
            </Link>
          ) : null}
        </div>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-[#FAFAF9] px-2 text-muted-foreground">OU</span>
        </div>
      </div>
      <div className="grid gap-3">
        <Button
          variant="outline"
          type="button"
          disabled={isLoading}
          className="text-md rounded-[11px] bg-[#EFEFF2] py-6 font-semibold hover:text-pinkDK"
          onClick={signInWithGoogle}
        >
          {isLoading ? (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Image src={GoogleG} alt="Google G Icon" className="mr-2 h-6 w-6" />
          )}{" "}
          Continuer avec Google
        </Button>
        {/* <Button
          variant="outline"
          type="button"
          disabled={isLoading}
          className="text-md rounded-[11px] bg-[#EFEFF2] py-6 font-semibold hover:text-pinkDK"
        >
          {isLoading ? (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Image src={FacebookF} alt="Facebook F Icon" className="mr-2 h-6 w-6" />
          )}{' '}
          Continuer avec Facebook
        </Button>
        <Button
          variant="outline"
          type="button"
          disabled={isLoading}
          className="text-md rounded-[11px] bg-[#EFEFF2] py-6 font-semibold hover:text-pinkDK"
        >
          {isLoading ? (
            <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Icons.apple className="mr-2 h-6 w-6" />
          )}{' '}
          Continuer avec Apple
        </Button> */}
      </div>
    </div>
  );
}
