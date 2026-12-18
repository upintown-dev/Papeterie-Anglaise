import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import '../globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/layout/Footer';
import { jsonLd } from '@/lib/json-ld';
import { getCategories } from '@/lib/categories';
import { getBoutique, getNotices } from '@/lib/boutique';
import { horairesJsonLd } from '@/lib/horaires';
import { CookieConsentProvider } from '@/lib/cookie-consent';
import { CookieBanner } from '@/components/CookieBanner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://papeterieanglaise.be';

const defaultTitle = 'Papeterie Anglaise | Papeterie Fine à Bruxelles';
const defaultDescription =
  'Votre boutique de papeterie fine à Woluwe-Saint-Lambert, Bruxelles. Impressions artisanales sur mesure depuis plus de 150 ans.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/images/emblem_logo.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
  title: {
    default: defaultTitle,
    template: '%s | Papeterie Anglaise',
  },
  description: defaultDescription,
  authors: [{ name: 'Papeterie Anglaise' }],
  alternates: {
    canonical: SITE_URL,
    languages: {
      'fr-BE': SITE_URL,
      'x-default': SITE_URL,
    },
  },
  openGraph: {
    url: SITE_URL,
    type: 'website',
    locale: 'fr_BE',
    siteName: 'Papeterie Anglaise',
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Papeterie Anglaise – Woluwe-Saint-Lambert, Bruxelles',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: ['/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Papeterie Anglaise',
  url: SITE_URL,
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/produits?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'Store'],
  '@id': `${SITE_URL}/#localbusiness`,
  name: 'Papeterie Anglaise',
  description:
    'Papeterie fine et impressions artisanales à Woluwe-Saint-Lambert, Bruxelles. Faire-part, cartes de visite, typographie, taille douce depuis 1872.',
  url: SITE_URL,
  email: 'papeterieanglaise@gmail.com',
  foundingDate: '1872',
  priceRange: '€€',
  image: `${SITE_URL}/og-default.png`,
  logo: `${SITE_URL}/images/logo.svg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Pl. Saint-Lambert 16/B',
    addressLocality: 'Woluwe-Saint-Lambert',
    addressRegion: 'Bruxelles',
    postalCode: '1200',
    addressCountry: 'BE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 50.841353,
    longitude: 4.4359725,
  },
  sameAs: [
    'https://www.instagram.com/papeterieanglaise',
    'https://www.facebook.com/papeterieanglaise',
  ],
  hasMap: 'https://maps.google.com/?q=Papeterie+Anglaise+Woluwe-Saint-Lambert',
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Cash, Credit Card',
  areaServed: [
    { '@type': 'City', name: 'Bruxelles' },
    { '@type': 'AdministrativeArea', name: 'Région de Bruxelles-Capitale' },
    { '@type': 'Country', name: 'Belgique' },
  ],
};

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [categories, boutique] = await Promise.all([
    getCategories(),
    getBoutique(),
  ]);
  const notices = getNotices(boutique);

  return (
    <html
      lang="fr"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd({
              ...localBusinessSchema,
              telephone: boutique.telephone,
              openingHoursSpecification: horairesJsonLd(boutique.horaires),
            }),
          }}
        />
        <meta name="apple-mobile-web-app-title" content="Papeterie Anglaise" />
        <meta property="twitter:domain" content={new URL(SITE_URL).hostname} />
        <meta property="twitter:url" content={SITE_URL} />
      </head>
      <body className="antialiased font-sans">
        <Script
          src="https://analytics.lab.upintown.dev/script.js"
          data-website-id="8daa4631-75c4-4229-9a8f-b5d6745b537e"
          strategy="lazyOnload"
        />
        <CookieConsentProvider>
          <div className="bg-zinc-50 text-zinc-900">
            {notices.length > 0 && (
              <div
                role="status"
                className="bg-primary text-white text-center text-sm px-6 py-3 space-y-1"
              >
                {notices.map((notice) => (
                  <p key={notice}>{notice}</p>
                ))}
              </div>
            )}
            <Navbar categories={categories} />
            {children}
            <Footer />
          </div>
          <CookieBanner />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
