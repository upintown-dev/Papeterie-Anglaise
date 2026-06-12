import { withPayload } from '@payloadcms/next/withPayload';

// ---------------------------------------------------------------------------
// Content Security Policy
// ---------------------------------------------------------------------------
// Architecture : Next.js App Router génère des scripts inline pour l'hydratation
// ce qui impose 'unsafe-inline' dans script-src. Pour supprimer cette exception
// et atteindre une CSP "strict", il faudrait migrer vers des nonces via un
// middleware Edge (cf. https://nextjs.org/docs/app/building-your-application/configuring/content-security-policy).
//
// require-trusted-types-for 'script' : protection XSS avancée (Chrome only).
// Non activé car incompatible avec GSAP DOM manipulation sans migration vers
// l'API TrustedTypes. À envisager lors d'une refonte.
// ---------------------------------------------------------------------------
const ContentSecurityPolicy = [
  "default-src 'self'",

  // Next.js inline hydration scripts + Umami analytics
  // 'unsafe-eval' is required by React in development mode for call stack reconstruction
  process.env.NODE_ENV === 'development'
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://analytics.lab.upintown.dev"
    : "script-src 'self' 'unsafe-inline' https://analytics.lab.upintown.dev",

  // Tailwind / styles inline
  "style-src 'self' 'unsafe-inline'",

  // Images locales + Google Maps tiles + sources distantes connues
  [
    "img-src 'self' data: blob:",
    'https://*.googleapis.com',
    'https://*.gstatic.com',
    'https://*.google.com',
    'https://images.unsplash.com',
    'https://papeterieanglaise.be',
  ].join(' '),

  // next/font sert les polices en local (/_next/static/media/)
  "font-src 'self'",

  [
    "connect-src 'self'",
    'https://analytics.lab.upintown.dev',
    'https://*.googleapis.com',
  ].join(' '),

  // Google Maps (chargé uniquement après consentement) + OSM (fallback)
  'frame-src https://maps.google.com https://www.google.com https://www.openstreetmap.org',

  // Interdictions explicites
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",

  // Empêche l'intégration de ce site dans un iframe externe (remplace X-Frame-Options)
  "frame-ancestors 'none'",
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'http', hostname: 'localhost', port: '3000', pathname: '/**' },
      { protocol: 'https', hostname: 'localhost', pathname: '/**' },
      // Production VPS — required for Payload CMS media optimization
      { protocol: 'https', hostname: 'papeterieanglaise.be', pathname: '/**' },
    ],
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/api/media/file/:path*',
          destination: '/media/:path*',
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // ── All /en/* routes → French equivalents ────────────────────────
      {
        source: '/en/contact-stationery-shop-printing-brussels',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/en/contact-stationery-shop-printing-brussels/',
        destination: '/contact',
        permanent: true,
      },
      {
        source:
          '/en/printing-announcement-cards-business-cards-stationery-brussels',
        destination: '/services',
        permanent: true,
      },
      {
        source:
          '/en/printing-announcement-cards-business-cards-stationery-brussels/',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/en/complete-custom-printing-stationery-brussels',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/en/complete-custom-printing-stationery-brussels/',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/en/traditional-printing-technique-stationery-brussels',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/en/traditional-printing-technique-stationery-brussels/',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/en/daily-professional-agenda-stationery-brussels',
        destination: '/produits',
        permanent: true,
      },
      {
        source: '/en/daily-professional-agenda-stationery-brussels/',
        destination: '/produits',
        permanent: true,
      },
      {
        source: '/en/penholder-writing-material-stationery-brussels',
        destination: '/produits',
        permanent: true,
      },
      {
        source: '/en/penholder-writing-material-stationery-brussels/',
        destination: '/produits',
        permanent: true,
      },
      { source: '/en/drawing', destination: '/produits', permanent: true },
      { source: '/en/drawing/', destination: '/produits', permanent: true },
      // Catch-all for any remaining /en/* pages not listed above
      { source: '/en/:path*', destination: '/', permanent: true },

      // ── Old French product pages → /produits ─────────────────────────
      {
        source: '/coffret-crayon-de-couleur-papeterie-bruxelles',
        destination: '/produits',
        permanent: true,
      },
      {
        source: '/coffret-crayon-de-couleur-papeterie-bruxelles/',
        destination: '/produits',
        permanent: true,
      },
      {
        source: '/agenda-professionnel-journalier-papeterie-bruxelles',
        destination: '/produits',
        permanent: true,
      },
      {
        source: '/agenda-professionnel-journalier-papeterie-bruxelles/',
        destination: '/produits',
        permanent: true,
      },
      {
        source: '/porte-plume-materiel-ecriture-papeterie-bruxelles',
        destination: '/produits',
        permanent: true,
      },
      {
        source: '/porte-plume-materiel-ecriture-papeterie-bruxelles/',
        destination: '/produits',
        permanent: true,
      },

      // ── Old French services/printing pages → /services ───────────────
      {
        source: '/impression-complete-personnalisee-papeterie-bruxelles',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/impression-complete-personnalisee-papeterie-bruxelles/',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/technique-d-impression-artisanale-papeterie-bruxelles',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/technique-d-impression-artisanale-papeterie-bruxelles/',
        destination: '/services',
        permanent: true,
      },

      // ── Old French contact page → /contact ───────────────────────────
      {
        source: '/contact-papeterie-boutique-impression-bruxelles',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/contact-papeterie-boutique-impression-bruxelles/',
        destination: '/contact',
        permanent: true,
      },

      // ── Old French about/history pages → / ───────────────────────────
      {
        source: '/histoire-la-papeterie-bruxelles',
        destination: '/',
        permanent: true,
      },
      {
        source: '/histoire-la-papeterie-bruxelles/',
        destination: '/',
        permanent: true,
      },
      // ── www → apex canonical redirect ────────────────────────────────
      {
        source: '/:path*',
        destination: 'https://papeterieanglaise.be/:path*',
        permanent: true,
        has: [{ type: 'host', value: 'www.papeterieanglaise.be' }],
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // ── Sécurité ────────────────────────────────────────────────────
          { key: 'Content-Security-Policy', value: ContentSecurityPolicy },

          // HSTS : force HTTPS pendant 2 ans, sous-domaines inclus.
          // N'ajouter `; preload` qu'après soumission à hstspreload.org.
          // Ce header est ignoré par les navigateurs en HTTP local.
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },

          // COOP : isole le contexte de navigation — empêche les attaques
          // de type Spectre via des fenêtres ouvrantes cross-origin.
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },

          // Bloque le MIME sniffing
          { key: 'X-Content-Type-Options', value: 'nosniff' },

          // Fallback pour les navigateurs ne supportant pas frame-ancestors CSP
          { key: 'X-Frame-Options', value: 'DENY' },

          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default withPayload(nextConfig);
