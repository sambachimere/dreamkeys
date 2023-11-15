"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import * as DropboxSign from "@dropbox/sign";
const fs = require("fs");
import path from "path";

import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/services/server/profile-service";
import { AuthenticationStatuses } from "@/types/auth-types";
import { getSession } from "@/services/server/auth-service";
import { UserTypes } from "@/types/database/UserTypes";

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
    return AuthenticationStatuses.SIGN_IN_ERROR;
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

  // console.log("actions.ts -> signUp -> phone_number", phone_number);

  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (password !== passwordConfirmation) {
    return AuthenticationStatuses.PASSWORDS_DO_NOT_MATCH;
  }

  // console.log("actions.ts -> signUp -> origin", origin);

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
    // console.log("actions.ts -> signUp -> error", error);
    return AuthenticationStatuses.SIGN_UP_ERROR;
  }

  return AuthenticationStatuses.SUCCESSFUL_SIGN_UP;
}

export async function forgotPassword(prevState: string | undefined, formData: FormData) {
  const origin = headers().get("origin");
  const email = formData.get("email") as string;

  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  // console.log("actions.ts -> forgotPassword -> origin", origin);

  const session = await getSession();
  const userProfile = await getCurrentProfile({ userId: session?.user?.id });

  if (userProfile?.to_be_deleted) {
    return AuthenticationStatuses.TO_BE_DELETED;
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/user/update-password`,
  });

  if (error) {
    // console.log("actions.ts -> forgotPassword -> error", error);
    return AuthenticationStatuses.FORGOT_PASSWORD_ERROR;
  }

  return AuthenticationStatuses.SUCCESSFUL_RESET_PASSWORD;
}

function redirectSignedInUser(user) {
  // console.log("actions.ts -> redirectSignedInUser", user);
  if (user?.to_be_deleted) {
    return AuthenticationStatuses.TO_BE_DELETED;
  } else if (user?.first_connection) {
    return redirect("/user/premiere-connexion");
  } else if (user?.last_active_dashboard === "owner" && !user?.onboarding_completed) {
    return redirect(user.last_onboarding_page);
  } else if (user?.last_active_dashboard === "owner" && user?.onboarding_completed) {
    return redirect("/user/owner");
  } else if (user?.last_active_dashboard === "tenant") {
    return redirect("/user/tenant");
  }
}

export async function createEmbeddedSignatureRequest() {
  const signatureRequestApi = new DropboxSign.SignatureRequestApi();
  signatureRequestApi.username = process.env.DROPBOX_API_KEY;

  const signer1: DropboxSign.SubSignatureRequestSigner = {
    emailAddress: "jack@example.com",
    name: "Jack",
    order: 0,
  };

  const signer2: DropboxSign.SubSignatureRequestSigner = {
    emailAddress: "jill@example.com",
    name: "Jill",
    order: 1,
  };

  const signingOptions: DropboxSign.SubSigningOptions = {
    draw: true,
    type: true,
    upload: true,
    phone: true,
    defaultType: DropboxSign.SubSigningOptions.DefaultTypeEnum.Draw,
  };

  const pdfFilePath = path.join(process.cwd(), "public", "dreamkeys-mandat.pdf");
  const fileStream = fs.createReadStream(pdfFilePath);

  const data: DropboxSign.SignatureRequestCreateEmbeddedRequest = {
    clientId: process.env.DROPBOX_CLIENT_ID,
    title: "NDA with Acme Co.",
    subject: "The NDA we talked about",
    message: "Please sign this NDA and then we can discuss more. Let me know if you have any questions.",
    signers: [signer1, signer2],
    ccEmailAddresses: ["lawyer1@dropboxsign.com", "lawyer2@dropboxsign.com"],
    // files: [fs.createReadStream("/public/dreamkeys-mandat.pdf")],
    files: [fileStream],
    signingOptions,
    testMode: true,
  };

  const result = signatureRequestApi.signatureRequestCreateEmbedded(data);
  // console.log("result: ", result);
  result
    .then((response) => {
      // console.log(response.body);
      return response.body;
    })
    .catch((error) => {
      console.log("Exception when calling Dropbox Sign API:");
      // console.log(error.body);
      console.log(error);
    });
}
