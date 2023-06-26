import { useState } from "react";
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

import { CreatePropertyModal } from "@/components/UI/Modal/CreatePropertyModal";
import { SellPropertyModal } from "@/components/UI/Modal/SellPropertyModal";
import { LinkingPerkModal } from "@/components/UI/Modal/LinkingPerkModal";
import { QuestionModal } from "@/components/UI/Modal/QuestionModal";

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

  const [displaySellPropertyModal, setdisplaySellPropertyModal] = useState(false);
  const [displayCreatePropertyModal, setdisplayCreatePropertyModal] = useState(false);
  const [displayLinkingPerkModal, setDisplayLinkingPerkModal] = useState(false);
  const [displayQuestionModal, setDisplayQuestionModal] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  return (
    <SessionContextProvider supabaseClient={supabase} initialSession={pageProps.initialSession}>
      {dashboard === "owner" && (
        <OwnerBaseLayout
          handleOnSellingAHomeClick={() => {
            setOpenModal(true);
            setdisplaySellPropertyModal(true);
            setdisplayCreatePropertyModal(false);
          }}
          handleOnAddAHomeClick={() => {
            setOpenModal(true);
            setdisplayCreatePropertyModal(true);
            setdisplaySellPropertyModal(false);
          }}
        >
          <Component {...pageProps} />
          {displayCreatePropertyModal && (
            <CreatePropertyModal
              openModal={openModal}
              setOpenModal={setOpenModal}
              onXMarkIconClick={(e) => {
                setOpenModal(false);
              }}
              cancelCallback={() => setOpenModal(false)}
            />
          )}
          {displaySellPropertyModal && (
            <SellPropertyModal
              openModal={openModal}
              setOpenModal={setOpenModal}
              onXMarkIconClick={(e) => {
                setOpenModal(false);
              }}
            />
          )}
        </OwnerBaseLayout>
      )}
      {dashboard === "tenant" && (
        <TenantBaseLayout
          handleOnLinkingPerkClick={() => {
            setDisplayQuestionModal(false);
            setDisplayLinkingPerkModal(true);
            setOpenModal(true);
          }}
          handleOnQuestionClick={() => {
            setDisplayLinkingPerkModal(false);
            setDisplayQuestionModal(true);
            setOpenModal(true);
          }}
        >
          <Component {...pageProps} />
          {displayLinkingPerkModal && (
            <LinkingPerkModal
              openModal={openModal}
              setOpenModal={setOpenModal}
              onXMarkIconClick={(e) => {
                setOpenModal(false);
              }}
            />
          )}
          {displayQuestionModal && (
            <QuestionModal
              openModal={openModal}
              setOpenModal={setOpenModal}
              onXMarkIconClick={(e) => {
                setOpenModal(false);
              }}
            />
          )}
        </TenantBaseLayout>
      )}
      <Toaster />
    </SessionContextProvider>
  );
}
