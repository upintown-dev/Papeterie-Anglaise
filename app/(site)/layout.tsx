import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import '../globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/layout/Footer';
import { getCategories } from '@/lib/categories';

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

const defaultTitle = 'Papeterie Anglaise | Woluwe-Saint-Lambert, Bruxelles';
const defaultDescription =
  'Votre papeterie fine à Woluwe-Saint-Lambert, Bruxelles. Carnets, stylos, fournitures de bureau et accessoires de qualité sélectionnés avec soin.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: '%s | Papeterie Anglaise',
  },
  description: defaultDescription,
  keywords: [
    'papeterie',
    'Bruxelles',
    'Woluwe-Saint-Lambert',
    'carnets',
    'stylos',
    'fournitures bureau',
    'papeterie fine',
    'accessoires bureau',
  ],
  authors: [{ name: 'Papeterie Anglaise' }],
  openGraph: {
    type: 'website',
    locale: 'fr_BE',
    siteName: 'Papeterie Anglaise',
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: '/og-default.jpg',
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
    images: ['/og-default.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: 'Papeterie Anglaise',
  description:
    'Papeterie fine et impressions artisanales à Woluwe-Saint-Lambert, Bruxelles. Faire-part, cartes de visite, typographie, taille douce depuis 1870.',
  url: SITE_URL,
  telephone: '+3225121871',
  email: 'info@papeterieanglaise.com',
  foundingDate: '1870',
  priceRange: '€€',
  image: `${SITE_URL}/og-default.jpg`,
  logo: `${SITE_URL}/images/logo.svg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Avenue de Tervueren',
    addressLocality: 'Woluwe-Saint-Lambert',
    addressRegion: 'Bruxelles',
    postalCode: '1200',
    addressCountry: 'BE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 50.8503,
    longitude: 4.4036,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '11:00',
      closes: '13:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '14:00',
      closes: '18:00',
    },
  ],
  sameAs: [
    'https://www.instagram.com/papeterieanglaise',
    'https://www.facebook.com/papeterieanglaise',
  ],
  hasMap: 'https://maps.google.com/?q=Papeterie+Anglaise+Woluwe-Saint-Lambert',
  currenciesAccepted: 'EUR',
  paymentAccepted: 'Cash, Credit Card',
  areaServed: {
    '@type': 'City',
    name: 'Bruxelles',
  },
};

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await getCategories();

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
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="antialiased font-sans" suppressHydrationWarning>
        <div className="bg-zinc-50 text-zinc-900">
          <Navbar categories={categories} />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
