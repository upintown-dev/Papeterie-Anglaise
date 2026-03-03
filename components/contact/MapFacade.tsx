'use client';

import { useState } from 'react';

const MAPS_EMBED =
  'https://maps.google.com/maps?q=Place+Saint-Lambert+16B,+1200+Woluwe-Saint-Lambert,+Belgium&t=&z=16&ie=UTF8&iwloc=&output=embed';

/**
 * Charge la carte Google Maps uniquement à la demande (clic utilisateur).
 *
 * Pourquoi : l'iframe Google Maps déclenche ~29 cookies tiers dès le chargement
 * de la page (NID, _Secure-OSID, etc.), ce qui pénalise la vie privée et le
 * score Lighthouse Best Practices. Cette façade retarde l'injection du tracker
 * jusqu'à ce que l'utilisateur manifeste explicitement son intention.
 */
export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        src={MAPS_EMBED}
        className="absolute inset-0 w-full h-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
        title="Papeterie Anglaise — Place Saint-Lambert, Bruxelles"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      className="absolute inset-0 w-full h-full bg-zinc-100 hover:bg-zinc-200 transition-colors duration-300 flex flex-col items-center justify-center gap-3 group cursor-pointer"
      aria-label="Afficher la carte Google Maps — Place Saint-Lambert 16B, Woluwe-Saint-Lambert"
    >
      {/* Pin icon */}
      <svg
        className="w-7 h-7 text-zinc-400 group-hover:text-zinc-600 transition-colors duration-300"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>

      <div className="flex flex-col items-center gap-0.5">
        <p className="text-sm text-zinc-700">Place Saint-Lambert 16B</p>
        <p className="text-xs text-zinc-400">Woluwe-Saint-Lambert</p>
      </div>

      <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-zinc-400 group-hover:text-zinc-600 transition-colors duration-300 border border-zinc-200 group-hover:border-zinc-400 px-4 py-1.5">
        Afficher la carte
      </span>
    </button>
  );
}
