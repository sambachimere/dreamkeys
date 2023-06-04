import type { AppProps } from "next/app";
import { supabase } from "@/utils/supabase";
import { SessionContextProvider, Session } from "@supabase/auth-helpers-react";
import { XMarkIcon } from "@heroicons/react/24/outline";

import useAuthStore from "@/stores/AuthStore";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import TenantBaseLayout from "@/components/UI/TenantBaseLayout";
import "@/styles/globals.css";
import { Toaster } from "react-hot-toast";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "@/i18n/en.json";
import fr from "@/i18n/fr.json";
import { useState } from "react";
import { SellHomePopup } from "@/components/UI/SellHomePopup";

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
    console.log("i18n is ready");
    console.log(t("Welcome to React"));
  });

export default function App({
  Component,
  pageProps,
}: AppProps<{
  initialSession: Session;
}>) {
  const { dashboard } = useAuthStore();

  const [displaySellAHomeModal, setDisplaySellAHomeModal] = useState(false);

  return (
    <SessionContextProvider supabaseClient={supabase} initialSession={pageProps.initialSession}>
      {dashboard === "owner" && (
        <div className="relative">
          <div onClick={() => setDisplaySellAHomeModal(false)} className={`h-screen ${displaySellAHomeModal ? "blur-sm" : ""}`}>
            <OwnerBaseLayout
              handleOnSellingAHomeClick={(e) => {
                e.stopPropagation();
                setDisplaySellAHomeModal(!displaySellAHomeModal);
              }}
            >
              <Component {...pageProps} />
            </OwnerBaseLayout>
          </div>
          {displaySellAHomeModal && (
            <SellHomePopup
              onXMarkIconClick={(e) => {
                e.stopPropagation();
                setDisplaySellAHomeModal(false);
              }}
            />
          )}
        </div>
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
