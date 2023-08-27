"use client";

import { useEffect, useState } from "react";
import { Session, createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { redirect } from "next/navigation";

export function useSession(cookies) {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    async function checkSession() {
      const supabase = createServerComponentClient({ cookies });

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        redirect("/");
      } else {
        setSession(session);
      }
    }

    checkSession();
  }, [cookies]);

  return session;
}
