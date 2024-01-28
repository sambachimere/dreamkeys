import "@/styles/globals.css";

import { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Toaster as ReactHotToast } from "react-hot-toast";

import { Toaster } from "@/components/UI/toaster";
import { Navbar } from "../../components/UI/navbar";
import { getSession } from "@/services/server/auth-service";
import { getCurrentProfile } from "@/services/server/profile-service";
import Footer from "@/components/footer";
import { ReactQueryProvider } from "@/components/providers/react-query-provider";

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

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const userProfile = await getCurrentProfile({ userId: session?.user?.id });

  return (
    <html lang="en" className={dmSans.className}>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />

      <body className="pt-header">
        <ReactQueryProvider>
          <Navbar userProfile={userProfile} />
          {children}
          <Footer />
        </ReactQueryProvider>
        <Toaster />
        <ReactHotToast />
      </body>
    </html>
  );
}
