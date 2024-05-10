import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  // The `/auth/callback` route is required for the server-side auth flow implemented
  // by the Auth Helpers package. It exchanges an auth code for the user's session.
  // https://supabase.com/docs/guides/auth/auth-helpers/nextjs#managing-sign-in-with-code-exchange
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  console.log("GET /auth/callback");

  if (code) {
    console.log("GET /auth/callback - code", code);
    const supabase = createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("GET /auth/callback - exchangeCodeForSession", error);
    }
    console.log("GET /auth/callback - session successfully setted", data);
  }

  console.log("GET /auth/callback - requestUrl.origin", requestUrl.origin);
  const next = requestUrl.searchParams.get("next");
  // console.log("auth/callback/route.ts -> GET -> next", next);
  if (next) {
    console.log("GET /auth/callback - redirecting to update-password", requestUrl.origin + "/user/update-password");
    return NextResponse.redirect(requestUrl.origin + "/user/update-password");
  }

  // URL to redirect to after sign in process completes
  // * /user layout should handle the redirection to the corresponding onboarding page
  console.log("GET /auth/callback - redirecting to user dashboard", requestUrl.origin + "/user");
  return NextResponse.redirect(requestUrl.origin + "/user");
}
