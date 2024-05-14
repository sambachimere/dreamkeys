"use client";

import { useState } from "react";
import Image from "next/image";

import { Icons } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";

import GoogleG from "@/public/logos/google-g.png";

import { createClient } from "@/lib/supabase/client";

export function GoogleAuthButton() {
  const supabase = createClient();
  const [isLoading, setIsLoading] = useState(false);

  async function signInWithGoogle() {
    setIsLoading(true);
    console.log("signInWithGoogle", {
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) {
      console.error("Sign-in with Google, error", error);
    }

    console.log("Sign-in with Google, data", data);
    setIsLoading(false);
  }
  return (
    <Button
      variant="outline"
      type="button"
      disabled={isLoading}
      className="text-md rounded-[11px] bg-[#EFEFF2] py-6 font-semibold hover:text-pinkDK"
      onClick={signInWithGoogle}
    >
      {isLoading ? (
        <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Image src={GoogleG} alt="Google G Icon" className="mr-2 h-6 w-6" />
      )}{" "}
      Continuer avec Google
    </Button>
  );
}
