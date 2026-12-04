import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const DEMO_ACCOUNTS = {
  owner: {
    email: "claire.moreau@dreamkeys-demo.fr",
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

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const role = body?.role as DemoRole;

    if (!role || !(role in DEMO_ACCOUNTS)) {
      return NextResponse.json({ error: "Rôle de démonstration invalide." }, { status: 400 });
    }

    const account = DEMO_ACCOUNTS[role];
    const password = process.env.DEMO_ACCOUNT_PASSWORD || "DreamKeys2026!";

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: account.email,
      password,
    });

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
