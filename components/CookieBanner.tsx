'use client';

import { useCookieConsent } from '@/lib/cookie-consent';

export function CookieBanner() {
  const { consent, accept, reject } = useCookieConsent();

  // Déjà répondu ou contexte non encore hydraté
  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Gestion des cookies"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:gap-10 md:px-10">
        {/* Texte */}
        <div className="flex flex-col gap-1.5 md:flex-1">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400">
            Cookies & Confidentialité
          </p>
          <p className="text-sm leading-relaxed text-zinc-600">
            Nous utilisons Google Maps pour afficher notre localisation. Google
            peut déposer des cookies tiers à des fins analytiques et
            publicitaires.{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-zinc-900 transition-colors duration-200"
            >
              Politique de confidentialité Google
            </a>
          </p>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={reject}
            className="px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase text-zinc-500 border border-zinc-200 hover:border-zinc-400 hover:text-zinc-700 transition-all duration-200"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={accept}
            className="px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase bg-zinc-900 text-white hover:bg-zinc-700 transition-colors duration-200"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
