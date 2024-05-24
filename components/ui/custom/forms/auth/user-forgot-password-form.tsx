"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Icons } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import toast from "react-hot-toast";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function UserForgotPasswordForm({ className, ...props }: UserAuthFormProps) {
  const supabase = createClient();
  const [isLoading, setIsLoading] = React.useState(false);
  const [email, setEmail] = React.useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback`,
    });

    if (error) {
      console.error("Error sending email:", error);
      toast.error("Une erreur est survenue. Veuillez réessayer ou nous contacter.");
      setIsLoading(false);
      return;
    }

    toast.success("Les instructions pour réinitialiser votre mot de passe vous ont été envoyées par email.");

    setIsLoading(false);
  }

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <form onSubmit={onSubmit}>
        <div className="grid gap-2">
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="email">
              Adresse email
            </Label>
            <Input
              className="text-md rounded-[11px] border border-[#A8A8A8] py-6 placeholder:text-[#9E9E9E]"
              id="email"
              type="email"
              name="email"
              placeholder="Adresse email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <Button disabled={isLoading} className="text-md rounded-[11px] bg-pinkDK py-6 text-white hover:bg-pinkDK">
            {isLoading && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
            M'envoyer les instructions par email
          </Button>
        </div>
      </form>
    </div>
  );
}
