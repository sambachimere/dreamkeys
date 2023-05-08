import type { AppProps } from "next/app";
import { supabase } from "@/utils/supabase";
import { SessionContextProvider, Session } from "@supabase/auth-helpers-react";

import { Header } from "@/components/UI/Header";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import "@/styles/globals.css";

export default function App({
  Component,
  pageProps,
}: AppProps<{
  initialSession: Session;
}>) {
  return (
    <SessionContextProvider supabaseClient={supabase} initialSession={pageProps.initialSession}>
      {/* <Header /> */}
      <OwnerBaseLayout>
        <Component {...pageProps} />
      </OwnerBaseLayout>
    </SessionContextProvider>
  );
}
