import { Header } from "@/components/UI/Header";
import "@/styles/globals.css";
import { supabase } from "@/utils/supabase";
import { SessionContextProvider, Session } from "@supabase/auth-helpers-react";
import type { AppProps } from "next/app";

export default function App({
  Component,
  pageProps,
}: AppProps<{
  initialSession: Session;
}>) {
  return (
    <SessionContextProvider
      supabaseClient={supabase}
      initialSession={pageProps.initialSession}
    >
      <Header />
      <Component {...pageProps} />
    </SessionContextProvider>
  );
}
