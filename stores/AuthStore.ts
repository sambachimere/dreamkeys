"use client";

import { create } from "zustand";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { redirect } from "next/navigation";

export type AuthStore = {
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const supabase = createClientComponentClient();

export const useAuthStore = create<AuthStore>((set) => ({
  signIn: async (email, password) => {
    const { error, data } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }
  },
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      redirect("/");
    } catch (error) {
      console.error("Error:", error);
    }
  },
}));
