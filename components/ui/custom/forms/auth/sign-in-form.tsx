import Link from "next/link";
import { redirect } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { PasswordInput } from "@/components/ui/custom/forms/password-input";
import { SubmitButton } from "@/components/ui/custom/forms/submit-button";

import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";
import { getProfileByUserId } from "@/services/server/profile-service";
import { getSession } from "@/services/server/auth-service";
import { GoogleAuthButton } from "./google-auth-button";

export async function SignInForm({ searchParams }: { searchParams: { message: string } }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    return redirect("/");
  }
  // console.log("user: ", user);

  const signIn = async (formData: FormData) => {
    "use server";

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      // TODO: user does not exist ? has been deleted ? real error ?
      return redirect("/sign-in?message=Une erreur est survenue. Veuillez réessayer ou nous contacter");
    }

    const session = await getSession();
    const userProfile = await getProfileByUserId({ userId: session?.user?.id });

    // console.log("SignInForm -> userProfile: ", userProfile);

    if (userProfile?.first_connection) {
      // * /user layout should handle the redirection to the corresponding onboarding page
      return redirect("/user");
    } else if (userProfile?.last_active_dashboard === "owner" && !userProfile?.onboarding_completed) {
      return redirect(userProfile.last_onboarding_page);
    } else if (userProfile?.last_active_dashboard === "owner" && userProfile?.onboarding_completed) {
      return redirect("/user/owner");
    } else if (userProfile?.last_active_dashboard === "tenant") {
      return redirect("/user/tenant");
    }
  };

  return (
    <div className={cn("grid gap-6")}>
      <form>
        <div className="grid gap-2">
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="email">
              Adresse email
            </Label>
            <Input
              name="email"
              placeholder="Adresse email"
              type="email"
              required
              className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
            />
          </div>
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="email">
              Password
            </Label>
            <PasswordInput
              name="password"
              placeholder="Mot de passe"
              type="password"
              required
              className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
            />
          </div>
          <SubmitButton
            formAction={signIn}
            pendingText="Connexion en cours..."
            className="text-md rounded-[11px] bg-pinkDK py-6 text-white"
          >
            Se connecter
          </SubmitButton>
          {searchParams?.message && (
            <div className="flex items-end justify-center space-x-1 py-2 text-center">
              <p aria-live="polite" className="text-sm text-red-500">
                {searchParams.message}
              </p>
            </div>
          )}
          <Link href="/forgot-password" className="text-md text-center underline">
            Mot de passe oublié ?
          </Link>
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
        <GoogleAuthButton />
      </div>
    </div>
  );
}
