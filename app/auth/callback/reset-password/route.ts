import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // The `/auth/callback/reset-password` route is required for the server-side auth flow implemented
  // by the Auth Helpers package. It exchanges an auth code for the user's session.
  // https://supabase.com/docs/guides/auth/auth-helpers/nextjs#managing-sign-in-with-code-exchange
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  console.log("GET /auth/callback/reset-password");

  if (code) {
    console.log("GET /auth/callback/reset-password - code", code);
    const supabase = createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("GET /auth/callback/reset-password - exchangeCodeForSession", error);
    }
    console.log("GET /auth/callback/reset-password - session successfully setted", data);
  }

  console.log("GET /auth/callback/reset-password - requestUrl.origin", requestUrl.origin);
  const next = requestUrl.searchParams.get("next");
  // console.log("auth/callback/route.ts -> GET -> next", next);
  if (next) {
    console.log("GET /auth/callback/reset-password - redirecting to update-password", requestUrl.origin + "/user/update-password");
    return NextResponse.redirect(requestUrl.origin + "/user/update-password");
  }

  // URL to redirect to after sign in process completes
  // * /user layout should handle the redirection to the corresponding onboarding page
  console.log("GET /auth/callback/reset-password - redirecting to user dashboard", requestUrl.origin + "/user");
  return NextResponse.redirect(requestUrl.origin + "/user");
}
