import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  // The `/auth/callback` route is required for the server-side auth flow implemented
  // by the Auth Helpers package. It exchanges an auth code for the user's session.
  // https://supabase.com/docs/guides/auth/auth-helpers/nextjs#managing-sign-in-with-code-exchange

  // console.log("auth/callback/route.ts -> GET -> request", request);

  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");

  if (code) {
    const supabase = createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  // console.log("auth/callback/route.ts -> GET -> requestUrl.origin", requestUrl.origin);

  const next = requestUrl.searchParams.get("next");
  // console.log("auth/callback/route.ts -> GET -> next", next);
  if (next) {
    return NextResponse.redirect(requestUrl.origin + "/user/update-password");
  }

  // URL to redirect to after sign in process completes
  // * /user layout should handle the redirection to the corresponding onboarding page
  return NextResponse.redirect(requestUrl.origin + "/user");
}
