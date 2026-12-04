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

    if (session?.user?.email?.toLowerCase() === "admin@dreamkeys-demo.fr") {
      return redirect("/admin/dashboard");
    }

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
    return redirect("/user/owner");
  };

  return (
    <div className={cn("grid gap-6")}>
      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="signin-email" className="text-sm font-medium text-slate-700">
            Adresse e-mail
          </Label>
          <Input
            id="signin-email"
            name="email"
            placeholder="prenom.nom@exemple.fr"
            type="email"
            autoComplete="email"
            required
            className="h-11 rounded-xl border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="signin-password" className="text-sm font-medium text-slate-700">
              Mot de passe
            </Label>
            <Link href="/forgot-password" className="text-xs font-medium text-slate-500 hover:text-pinkDK">
              Mot de passe oublié ?
            </Link>
          </div>
          <PasswordInput
            id="signin-password"
            name="password"
            placeholder="Votre mot de passe"
            type="password"
            autoComplete="current-password"
            required
            className="h-11 rounded-xl border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400"
          />
        </div>

        <SubmitButton
          formAction={signIn}
          pendingText="Connexion..."
          className="h-11 w-full rounded-xl bg-pinkDK text-sm font-semibold text-white shadow-sm transition hover:bg-pinkDK/90"
        >
          Se connecter
        </SubmitButton>

        {searchParams?.message && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-center">
            <p aria-live="polite" className="text-sm font-medium text-red-600">
              {searchParams.message}
            </p>
          </div>
        )}
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-[#FAF9F7] px-3 font-medium text-slate-400">ou</span>
        </div>
      </div>

      <div className="grid gap-3">
        <GoogleAuthButton />
      </div>
    </div>
  );
}
