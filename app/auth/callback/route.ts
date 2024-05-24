import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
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

    if (data["redirectType"] && data["redirectType"] === "PASSWORD_RECOVERY") {
      console.log("GET /auth/callback - redirecting to update-password", requestUrl.origin + "/user/update-password");
      return NextResponse.redirect(requestUrl.origin + "/update-password");
    }
  }

  console.log("GET /auth/callback - requestUrl.origin", requestUrl.origin);
  const next = requestUrl.searchParams.get("next");

  if (next) {
    console.log("GET /auth/callback - redirecting to update-password", requestUrl.origin + "/user/update-password");
    return NextResponse.redirect(requestUrl.origin + "/update-password");
  }

  // URL to redirect to after sign in process completes
  // * /user layout should handle the redirection to the corresponding onboarding page
  console.log("GET /auth/callback - redirecting to user dashboard", requestUrl.origin + "/user");
  return NextResponse.redirect(requestUrl.origin + "/user");
}
