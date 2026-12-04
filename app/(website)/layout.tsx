import { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/views/website/navbar";
import { AlternateFooter } from "@/components/views/website/alternate-footer";

import { getSession } from "@/services/server/auth-service";
import { getProfileByUserId } from "@/services/server/profile-service";

export const metadata: Metadata = {
  title: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: ["Location", "Gestion Locative", "Propriétaire", "Locataire", "Immobilier France"],
  icons: {
    icon: "/favicon.png",
  },
};

export default async function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  const userProfile = await getProfileByUserId({ userId: session?.user?.id });

  return (
    <div className="pt-header">
      <Navbar userProfile={userProfile} />
      {children}
      <AlternateFooter />
    </div>
  );
}
