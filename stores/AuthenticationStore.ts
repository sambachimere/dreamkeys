"use client";

import { create } from "zustand";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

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
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }
  },
}));
