import '@/styles/globals.css';
import 'leaflet/dist/leaflet.css';
import 'maplibre-gl/dist/maplibre-gl.css';

import type { Metadata, Viewport } from 'next';
import { DM_Sans, Playfair_Display } from 'next/font/google';
import { Toaster as ReactHotToast } from 'react-hot-toast';

import { siteConfig } from '@/config/site';
import { Toaster } from '@/components/ui/toaster';
import { ReactQueryProvider } from '@/components/providers/react-query-provider';
import { DemoRoleSwitcher } from '@/components/ui/custom/demo/demo-role-switcher';

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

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
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-serif',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`}>
      <head>
        <link rel="preconnect" href="https://zfedtiqpbvtbgljaimui.supabase.co" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://tiles.openfreemap.org" crossOrigin="anonymous" />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-darkBlueDK focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Aller au contenu principal
        </a>
        <ReactQueryProvider>
          <div id="main-content">{children}</div>
          <DemoRoleSwitcher />
        </ReactQueryProvider>
        <Toaster />
        <ReactHotToast />
      </body>
    </html>
  );
}
