import "@/styles/globals.css";

import { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "@/i18n/en.json";
import fr from "@/i18n/fr.json";
import { ClientSideWrapper } from "@/components/utils/ClientSideWrapper";

// TODO: Customize
// const meta = {
//   title: 'Next.js Subscription Starter',
//   description: 'Brought to you by Vercel, Stripe, and Supabase.',
//   cardImage: '/og.png',
//   robots: 'follow, index',
//   favicon: '/favicon.ico',
//   url: 'https://subscription-starter.vercel.app',
//   type: 'website'
// };

// export const metadata = {
//   title: meta.title,
//   description: meta.description,
//   cardImage: meta.cardImage,
//   robots: meta.robots,
//   favicon: meta.favicon,
//   url: meta.url,
//   type: meta.type,
//   openGraph: {
//     url: meta.url,
//     title: meta.title,
//     description: meta.description,
//     cardImage: meta.cardImage,
//     type: meta.type,
//     site_name: meta.title
//   },
//   twitter: {
//     card: 'summary_large_image',
//     site: '@vercel',
//     title: meta.title,
//     description: meta.description,
//     cardImage: meta.cardImage
//   }
// };

export const metadata: Metadata = {
  title: "DreamKeys",
  description: "Site internet DreamKeys",
};

// i18n
//   .use(initReactI18next)
//   .init({
//     resources: {
//       en: {
//         translation: en,
//       },
//       fr: {
//         translation: fr,
//       },
//     },
//     lng: "fr",
//     fallbackLng: "fr",

//     interpolation: {
//       escapeValue: false, // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
//     },
//   })
//   .then((t) => {
//     // // console.log("i18n is ready");
//     // // console.log(t("Welcome to React"));
//   });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
      <Toaster />
    </html>
  );
}
