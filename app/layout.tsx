import type { Metadata } from 'next';
import { Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { CookieBanner } from '@/components/cookie-banner';
import { SiteChrome } from '@/components/site-chrome';
import { ThemeProvider } from '@/components/theme-provider';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { POSITIONING } from '@/lib/plans';
import { JsonLd, siteGraph } from '@/lib/structured-data';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tensr.xyz'),
  title: {
    template: '%s | Tensr',
    default: 'Every number, traced to the people behind it · Tensr',
  },
  description: POSITIONING,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/tensr_icon_light.png', sizes: '560x576', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: 'https://www.tensr.xyz',
    title: 'Every number, traced to the people behind it · Tensr',
    description: POSITIONING,
    siteName: 'Tensr',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@TensrXYZ',
    creator: '@TensrXYZ',
    title: 'Every number, traced to the people behind it · Tensr',
    description: POSITIONING,
  },
  category: 'Survey Analysis Software',
  manifest: '/manifest.json',
  other: {
    'msapplication-TileColor': '#26251e',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd data={siteGraph()} />
      </head>
      <body className="antialiased bg-page text-text-primary font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <RootProvider theme={{ enabled: false, hotKey: false }}>
            <SiteChrome>{children}</SiteChrome>
            <CookieBanner />
          </RootProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
