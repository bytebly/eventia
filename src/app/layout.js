
import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import Providers from '@/components/ui/Providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/layout/ScrollProgress';
import JsonLd from '@/components/seo/JsonLd';
import { siteGraph } from '@/lib/schema';
import { site } from '@/data/site';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import ScrollToTop from '@/components/layout/ScrollToTop';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: site.themeColor,
  colorScheme: 'light',
};

const defaultTitle = `${site.name} | ${site.tagline}`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [
    'Eventia Pharmaceuticals',
    'Eventia Pharma',
    'eventiapharma.com',
    'pharmaceutical marketing company',
    'pharma marketing company Ahmedabad',
    'pharma marketing company Mumbai',
    'pharma company Gujarat',
    'pharma company Maharashtra',
    'pharma company Rajasthan',
    'orthopaedic medicines',
    'gynaecology medicines',
    'physician range',
    'general practice medicines',
    'pharma brands for doctors',
    'ISO 9001:2015 GMP certified pharma company',
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: 'healthcare',
  alternates: { canonical: './' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_IN',
    title: defaultTitle,
    description: site.description,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: site.shortName,
    statusBarStyle: 'default',
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
  },
  other: {
    // Head office is Mumbai (Malad West); the Ahmedabad office is covered by the LocalBusiness schema.
    'geo.region': 'IN-MH',
    'geo.placename': 'Mumbai',
    'geo.country': 'IN',
    'msapplication-config': '/browserconfig.xml',
    'msapplication-TileColor': site.themeColor,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang={site.locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <JsonLd data={siteGraph()} />
      </head>

      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Providers>
          <ScrollProgress />
          <ScrollToTop />
          <Navbar />

          <main id="main" tabIndex={-1}>
            {children}
          </main>

          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
