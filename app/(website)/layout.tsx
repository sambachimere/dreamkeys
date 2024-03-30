import '@/styles/globals.css';

import { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import { Toaster as ReactHotToast } from 'react-hot-toast';

import { siteConfig } from '@/config/site';

import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/views/website/navbar';
import { Footer } from '@/components/views/website/footer';
import { AlternateFooter } from '@/components/views/website/alternate-footer';
import { ReactQueryProvider } from '@/components/providers/react-query-provider';

import { getSession } from '@/services/server/auth-service';
import { getProfileByUserId } from '@/services/server/profile-service';

export const metadata: Metadata = {
  title: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: [
    'Location',
    'Gestion Locative',
    'Propriétaire',
    'Locataire',
    'Radix UI',
  ],
  icons: {
    icon: '/favicon.png',
  },
};

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  const userProfile = await getProfileByUserId({ userId: session?.user?.id });

  return (
    <div className={dmSans.className}>
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />

      <div className="pt-header">
        <ReactQueryProvider>
          <Navbar userProfile={userProfile} />
          {children}
          {/* <Footer /> */}
          <AlternateFooter />
        </ReactQueryProvider>
        <Toaster />
        <ReactHotToast />
      </div>
    </div>
  );
}
