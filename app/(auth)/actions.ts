"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { AuthenticationStatuses } from "@/types/auth-types";
import { getSession } from "@/services/server/auth-service";
import { getProfileByUserId } from "@/services/server/profile-service";

export async function signInAction(prevState, formData: FormData) {
  console.log("actions.ts -> signInAction -> formData", formData);

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const supabase = createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // return redirect("/sign-in?message=Could not authenticate user");
    return AuthenticationStatuses.SIGN_IN_ERROR;
  }

  const session = await getSession();
  const userProfile = await getProfileByUserId({ userId: session?.user?.id });

  return redirectSignedInUser(userProfile);
}

function redirectSignedInUser(user) {
  // console.log("actions.ts -> redirectSignedInUser", user);
  if (user?.to_be_deleted) {
    return AuthenticationStatuses.TO_BE_DELETED;
  } else if (user?.first_connection) {
    // * /user layout should handle the redirection to the corresponding onboarding page
    return redirect("/user");
  } else if (user?.last_active_dashboard === "owner" && !user?.onboarding_completed) {
    return redirect(user.last_onboarding_page);
  } else if (user?.last_active_dashboard === "owner" && user?.onboarding_completed) {
    return redirect("/user/owner");
  } else if (user?.last_active_dashboard === "tenant") {
    return redirect("/user/tenant");
  }
}
