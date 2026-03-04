'use client';

import Link from 'next/link';
import { useCookieConsent } from '@/lib/cookie-consent';

export function CookieBanner() {
  const { consent, accept, reject, mounted } = useCookieConsent();

  if (!mounted || consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Gestion des cookies"
      className="animate-slide-up fixed bottom-0 left-0 right-0 z-50"
    >
      {/* Ligne décorative en haut */}
      <div className="h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent" />

      <div className="bg-white/98 backdrop-blur-md px-6 py-6 md:px-10 md:py-7">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 md:flex-row md:items-center md:gap-16">
          {/* Icône + texte */}
          <div className="flex gap-4 md:flex-1">
            {/* Shield icon */}
            <div className="mt-0.5 shrink-0">
              <svg
                className="w-5 h-5 text-zinc-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                />
              </svg>
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="font-serif text-base text-zinc-900 leading-snug">
                Votre vie privée
              </p>
              <p className="text-sm leading-relaxed text-zinc-500">
                Nous utilisons Google Maps pour afficher notre localisation.
                Google peut déposer des cookies à des fins d&apos;audience et de
                publicité.{' '}
                <Link
                  href="/politique-de-confidentialite"
                  className="text-zinc-700 underline underline-offset-2 hover:text-zinc-900 transition-colors duration-200"
                >
                  Politique de confidentialité
                </Link>
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button
              type="button"
              onClick={reject}
              className="px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase text-zinc-400 border border-zinc-200 hover:border-zinc-400 hover:text-zinc-700 transition-all duration-200"
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={accept}
              className="px-5 py-2.5 text-[11px] tracking-[0.15em] uppercase bg-zinc-900 text-white hover:bg-primary transition-colors duration-300"
            >
              Accepter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
