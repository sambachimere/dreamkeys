import "@/styles/globals.css";

import { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Toaster as ReactHotToast } from "react-hot-toast";

import { Toaster } from "@/components/UI/toaster";
import { ReactQueryProvider } from "@/components/providers/react-query-provider";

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
  icons: {
    icon: "/favicon.png",
  },
};

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.className}>
      <body>
        <ReactQueryProvider>{children}</ReactQueryProvider>
        <Toaster />
        <ReactHotToast />
      </body>
    </html>
  );
}
