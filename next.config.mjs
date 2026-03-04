import { withPayload } from '@payloadcms/next/withPayload';
import { withSentryConfig } from '@sentry/nextjs';

// ---------------------------------------------------------------------------
// Content Security Policy
// ---------------------------------------------------------------------------
// Architecture : Next.js App Router génère des scripts inline pour l'hydratation
// ce qui impose 'unsafe-inline' dans script-src. Pour supprimer cette exception
// et atteindre une CSP "strict", il faudrait migrer vers des nonces via un
// middleware Edge (cf. https://nextjs.org/docs/app/building-your-application/configuring/content-security-policy).
//
// require-trusted-types-for 'script' : protection XSS avancée (Chrome only).
// Non activé car incompatible avec GSAP DOM manipulation et Sentry Replay (rrweb)
// sans migration vers l'API TrustedTypes. À envisager lors d'une refonte.
// ---------------------------------------------------------------------------
const ContentSecurityPolicy = [
  "default-src 'self'",

  // Next.js inline hydration scripts + Umami analytics
  "script-src 'self' 'unsafe-inline' https://analytics.lab.upintown.dev",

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

  // Sentry : les erreurs transitent par le tunnel /monitoring ('self').
  // Les domaines Sentry directs sont ajoutés en fallback.
  [
    "connect-src 'self'",
    'https://*.sentry.io',
    'https://*.ingest.sentry.io',
    'https://*.ingest.us.sentry.io',
    'https://analytics.lab.upintown.dev',
    'https://*.googleapis.com',
  ].join(' '),

  // Google Maps (chargé uniquement après consentement) + OSM (fallback)
  'frame-src https://maps.google.com https://www.google.com https://www.openstreetmap.org',

  // Sentry Replay utilise un Web Worker créé via blob URL (rrweb)
  'worker-src blob:',

  // Interdictions explicites
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",

  // Empêche l'intégration de ce site dans un iframe externe (remplace X-Frame-Options)
  "frame-ancestors 'none'",
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'http', hostname: 'localhost', pathname: '/**' },
      { protocol: 'https', hostname: 'localhost', pathname: '/**' },
      // Production VPS — required for Payload CMS media optimization
      { protocol: 'https', hostname: 'papeterieanglaise.be', pathname: '/**' },
    ],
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

export default withSentryConfig(withPayload(nextConfig), {
  org: 'upintown',
  project: 'papeterie-anglaise',

  // Affiche les logs d'upload des source maps uniquement en CI
  silent: !process.env.CI,

  // Upload un ensemble plus large de source maps pour de meilleures stack traces
  widenClientFileUpload: true,

  // Supprime les commentaires `//# sourceMappingURL` des bundles client après upload.
  // Les source maps sont bien uploadées vers Sentry (symbolication OK) mais
  // ne sont pas accessibles publiquement → élimine les warnings Lighthouse.
  hideSourceMaps: true,

  // Route les requêtes Sentry via Next.js pour contourner les bloqueurs de pubs
  tunnelRoute: '/monitoring',

  webpack: {
    automaticVercelMonitors: true,
    treeshake: {
      removeDebugLogging: true,
    },
  },
});
