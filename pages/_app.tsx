import type { AppProps } from "next/app";
import { supabase } from "@/utils/supabase";
import { SessionContextProvider, Session } from "@supabase/auth-helpers-react";

import useAuthStore from "@/stores/AuthStore";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import TenantBaseLayout from "@/components/UI/TenantBaseLayout";
import "@/styles/globals.css";
import { Toaster } from "react-hot-toast";

export default function App({
  Component,
  pageProps,
}: AppProps<{
  initialSession: Session;
}>) {
  const { dashboard } = useAuthStore();

  return (
    <SessionContextProvider supabaseClient={supabase} initialSession={pageProps.initialSession}>
      {dashboard === "owner" && (
        <OwnerBaseLayout>
          <Component {...pageProps} />
        </OwnerBaseLayout>
      )}
      {dashboard === "tenant" && (
        <TenantBaseLayout>
          <Component {...pageProps} />
        </TenantBaseLayout>
      )}
      <Toaster />
    </SessionContextProvider>
  );
}
