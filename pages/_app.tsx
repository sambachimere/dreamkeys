import { ReactElement, ReactNode, useState } from "react";
import type { AppProps } from "next/app";
import { supabase } from "@/utils/supabase";
import { SessionContextProvider, Session } from "@supabase/auth-helpers-react";

import "@/styles/globals.css";
import { Toaster } from "react-hot-toast";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "@/i18n/en.json";
import fr from "@/i18n/fr.json";

import { NextPage } from "next";
import { createPagesBrowserClient } from "@supabase/auth-helpers-nextjs";

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },
      fr: {
        translation: fr,
      },
    },
    lng: "fr",
    fallbackLng: "fr",

    interpolation: {
      escapeValue: false, // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    },
  })
  .then((t) => {
    // // console.log("i18n is ready");
    // // console.log(t("Welcome to React"));
  });

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const [supabaseClient] = useState(() => createPagesBrowserClient());
  const getLayout = Component.getLayout || ((page) => page);

  return getLayout(
    // <SessionContextProvider supabaseClient={supabase} initialSession={pageProps.initialSession}>
    <SessionContextProvider supabaseClient={supabaseClient} initialSession={pageProps.initialSession}>
      <Component {...pageProps} />
      <Toaster />
    </SessionContextProvider>
  );
}
