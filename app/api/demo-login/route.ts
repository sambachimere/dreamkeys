import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

const OWNER_DEMO_EMAIL = "jules.cesar@dreamkeys-demo.fr";
const LEGACY_OWNER_DEMO_EMAIL = "claire.moreau@dreamkeys-demo.fr";

const DEMO_ACCOUNTS = {
  owner: {
    email: OWNER_DEMO_EMAIL,
    redirectTo: "/user/owner",
  },
  tenant: {
    email: "lucas.bernard@dreamkeys-demo.fr",
    redirectTo: "/user/tenant",
  },
  admin: {
    email: "admin@dreamkeys-demo.fr",
    redirectTo: "/admin/dashboard",
  },
} as const;

type DemoRole = keyof typeof DEMO_ACCOUNTS;

async function ensureOwnerDemoPersona() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return;
  }

  try {
    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("profile_id, first_name, last_name, email, referral_code, rib")
      .in("email", [OWNER_DEMO_EMAIL, LEGACY_OWNER_DEMO_EMAIL])
      .limit(1)
      .maybeSingle();

    if (!profile?.profile_id) return;

    const currentRib =
      profile.rib && typeof profile.rib === "object" && !Array.isArray(profile.rib)
        ? (profile.rib as Record<string, string>)
        : {};

    const needsSync =
      profile.first_name !== "Jules" ||
      profile.last_name !== "César" ||
      profile.email !== OWNER_DEMO_EMAIL ||
      profile.referral_code !== "DK-JULES26" ||
      currentRib.account_holder !== "Jules César";

    if (!needsSync) return;

    const updatedRib = {
      ...currentRib,
      account_holder: "Jules César",
    };

    await supabaseAdmin.auth.admin.updateUserById(profile.profile_id, {
      email: OWNER_DEMO_EMAIL,
      email_confirm: true,
      user_metadata: {
        email: OWNER_DEMO_EMAIL,
        first_name: "Jules",
        last_name: "César",
        type: "owner",
        referral_code: "DK-JULES26",
      },
    });

    await supabaseAdmin
      .from("profiles")
      .update({
        first_name: "Jules",
        last_name: "César",
        email: OWNER_DEMO_EMAIL,
        referral_code: "DK-JULES26",
        rib: updatedRib,
      })
      .eq("profile_id", profile.profile_id);

    await supabaseAdmin
      .from("signatories")
      .update({
        first_name: "Jules",
        last_name: "César",
        email: OWNER_DEMO_EMAIL,
      })
      .eq("email", LEGACY_OWNER_DEMO_EMAIL);

    await supabaseAdmin
      .from("sponsorship")
      .update({ referral_code: "DK-JULES26" })
      .eq("sponsor_id", profile.profile_id);

    await supabaseAdmin
      .from("payments")
      .update({ beneficiary_account: updatedRib })
      .eq("receiver", profile.profile_id)
      .not("beneficiary_account", "is", null);
  } catch (err) {
    console.error("[demo-login] Failed to sync owner demo persona:", err);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const role = body?.role as DemoRole;

    if (!role || !(role in DEMO_ACCOUNTS)) {
      return NextResponse.json({ error: "Rôle de démonstration invalide." }, { status: 400 });
    }

    if (role === "owner") {
      await ensureOwnerDemoPersona();
    }

    const account = DEMO_ACCOUNTS[role];
    const password = process.env.DEMO_ACCOUNT_PASSWORD || "DreamKeys2026!";

    const supabase = createClient();
    let { error } = await supabase.auth.signInWithPassword({
      email: account.email,
      password,
    });

    if (error && role === "owner") {
      const fallback = await supabase.auth.signInWithPassword({
        email: LEGACY_OWNER_DEMO_EMAIL,
        password,
      });
      error = fallback.error;
    }

    if (error) {
      return NextResponse.json(
        { error: "Impossible d'ouvrir l'espace de démonstration pour le moment." },
        { status: 500 },
      );
    }

    cookies().set("dk_demo_role", role, {
      httpOnly: false,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return NextResponse.json({ ok: true, role, redirectTo: account.redirectTo });
  } catch {
    return NextResponse.json({ error: "Erreur serveur lors de la connexion démo." }, { status: 500 });
  }
}
