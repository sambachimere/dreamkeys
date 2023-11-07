"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/services/server/profile-service";
import { AuthenticationErrors } from "@/types/auth-types";
import { getSession } from "@/services/server/auth-service";

export async function signIn(prevState: string | undefined, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // return redirect("/login?message=Could not authenticate user");
    return AuthenticationErrors.SIGN_IN_ERROR;
  }

  const session = await getSession();

  const userProfile = await getCurrentProfile({ userId: session?.user?.id });

  // return redirect("/");
  return redirectSignedInUser(userProfile);
}

export async function signUp(prevState: string | undefined, formData: FormData) {
  const origin = headers().get("origin");
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const passwordConfirmation = formData.get("password_confirmation") as string;
  const first_name = formData.get("first_name") as string;
  const last_name = formData.get("last_name") as string;
  const phone_number = formData.get("phone_number") as string;
  const is_owner = formData.get("is_owner") as string;

  console.log("actions.ts -> signUp -> phone_number", phone_number);

  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (password !== passwordConfirmation) {
    return AuthenticationErrors.PASSWORDS_DO_NOT_MATCH;
  }

  console.log("actions.ts -> signUp -> origin", origin);

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      data: {
        email: email,
        first_name: first_name,
        last_name: last_name,
        phone_number: phone_number,
        type: is_owner ? "owner" : "tenant",
      },
    },
  });

  if (error) {
    console.log("actions.ts -> signUp -> error", error);
    return AuthenticationErrors.SIGN_UP_ERROR;
  }

  return AuthenticationErrors.SUCCESSFUL_SIGN_UP;
}

function redirectSignedInUser(user) {
  console.log("actions.ts -> redirectSignedInUser", user);
  if (user?.first_connection) {
    return redirect("/user/premiere-connexion");
  } else if (user?.last_active_dashboard === "owner" && !user?.onboarding_completed) {
    return redirect(user.last_onboarding_page);
  } else if (user?.last_active_dashboard === "owner" && user?.onboarding_completed) {
    return redirect("/user/owner");
  } else if (user?.last_active_dashboard === "tenant") {
    return redirect("/user/tenant");
  }
}
