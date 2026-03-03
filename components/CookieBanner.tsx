'use client';

import { useCookieConsent } from '@/lib/cookie-consent';

export function CookieBanner() {
  const { consent, accept, reject } = useCookieConsent();

  if (consent !== null) return null;

  return (
    /* Desktop : carte bas-droite — Mobile : bandeau plein-bas */
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Gestion des cookies"
      className="
        fixed z-50 animate-cookie-in
        bottom-0 left-0 right-0
        sm:bottom-6 sm:right-6 sm:left-auto sm:w-80
      "
    >
      <div className="bg-white shadow-2xl border border-zinc-100 flex flex-col overflow-hidden">

        {/* Ligne d'accent couleur primaire */}
        <div className="h-[3px] w-full bg-primary shrink-0" />

        <div className="p-6 flex flex-col gap-5">

          {/* En-tête */}
          <div className="flex items-center gap-3">
            <div className="shrink-0 w-8 h-8 bg-zinc-50 border border-zinc-100 flex items-center justify-center">
              <svg
                className="w-4 h-4 text-zinc-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400">
                Confidentialité
              </p>
              <p className="text-sm font-medium text-zinc-900 leading-tight mt-0.5">
                Paramètres des cookies
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs leading-relaxed text-zinc-500">
            Nous utilisons{' '}
            <span className="text-zinc-700 font-medium">Google Maps</span> pour
            afficher notre localisation. Google peut déposer des cookies à des
            fins analytiques et publicitaires.
          </p>

          {/* Lien politique */}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.15em] uppercase text-zinc-400 hover:text-zinc-700 transition-colors duration-200 w-fit"
          >
            Politique Google
            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>

          {/* Actions */}
          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={accept}
              className="w-full py-3 bg-zinc-900 text-white text-[11px] tracking-[0.18em] uppercase font-semibold hover:bg-primary transition-colors duration-300"
            >
              Accepter
            </button>
            <button
              type="button"
              onClick={reject}
              className="w-full py-2.5 text-[11px] tracking-[0.15em] uppercase text-zinc-400 hover:text-zinc-700 border border-zinc-200 hover:border-zinc-400 transition-all duration-200"
            >
              Continuer sans accepter
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
