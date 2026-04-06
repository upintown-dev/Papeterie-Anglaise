'use client';

import { useRef } from 'react';
import { useReveal } from '@/lib/useReveal';

export default function ProductsHeader({
  categoryName,
}: {
  categoryName?: string;
} = {}) {
  const headerRef = useRef<HTMLElement>(null);

  useReveal(headerRef);

  return (
    <header
      ref={headerRef}
      className="pt-24 pb-8 md:pt-32 md:pb-12 lg:py-40 lg:pb-16 text-center relative overflow-hidden reveal"
    >
      <div className="container mx-auto px-6 relative z-10">
        <h1
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tighter mb-6 text-zinc-900 leading-[0.9]"
        >
          {categoryName ? (
            <span className="italic font-light text-zinc-800">
              {categoryName}
            </span>
          ) : (
            <>
              Collection
              <br />
              <span className="italic font-light text-zinc-800">Papeterie</span>
            </>
          )}
        </h1>
        <p
          className="max-w-xl mx-auto text-lg md:text-xl text-zinc-600 font-light leading-relaxed"
        >
          L&apos;art de l&apos;écriture sublimé par une sélection rigoureuse
          d&apos;objets intemporels.
        </p>
      </div>

      {/* Decorative background element — SVG ampersand (replaces 35vw text glyph) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full z-0 pointer-events-none select-none overflow-hidden flex justify-center items-center">
        <svg
          viewBox="0 0 100 120"
          className="w-[55vw] max-w-[600px] text-zinc-900 opacity-[0.06]"
          aria-hidden
          fill="currentColor"
        >
          <text
            x="50%"
            y="90%"
            textAnchor="middle"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="120"
          >
            &amp;
          </text>
        </svg>
      </div>
    </header>
  );
}
