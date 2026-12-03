import '@/styles/globals.css';
import 'leaflet/dist/leaflet.css';

import { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import { Toaster as ReactHotToast } from 'react-hot-toast';

import { siteConfig } from '@/config/site';
import { Toaster } from '@/components/ui/toaster';
import { ReactQueryProvider } from '@/components/providers/react-query-provider';

export const metadata: Metadata = {
  title: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: ['Location', 'Gestion Locative', 'Propriétaire', 'Locataire', 'Immobilier'],
  icons: {
    icon: '/favicon.png',
  },
};

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={dmSans.className}>
      <body>
        <ReactQueryProvider>{children}</ReactQueryProvider>
        <Toaster />
        <ReactHotToast />
      </body>
    </html>
  );
}
