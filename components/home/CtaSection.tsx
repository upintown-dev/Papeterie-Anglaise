'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { useReveal } from '@/lib/useReveal';

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useReveal(sectionRef);
  useReveal(bodyRef);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 lg:py-36 border-t border-zinc-100 reveal"
    >
      <div className="container mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-16 lg:mb-24">
          <p className="text-[11px] tracking-[0.3em] uppercase text-zinc-500 font-semibold">
            Démarrer un projet
          </p>
          <p className="text-[11px] tracking-[0.25em] uppercase text-zinc-500">
            Bruxelles — Depuis 1870
          </p>
        </div>

        {/* Heading */}
        <h2
          className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] text-zinc-900 leading-[1.05] tracking-tight mb-12 lg:mb-16"
        >
          Parlons de
          <br />
          votre projet
        </h2>

        {/* Divider */}
        <div className="w-full h-px bg-zinc-200 mb-12 lg:mb-16" />

        {/* Body + CTA */}
        <div
          ref={bodyRef}
          className="grid grid-cols-1 lg:grid-cols-[1fr_auto] items-end gap-10 lg:gap-16 reveal-stagger"
        >
          <p className="text-zinc-500 text-base lg:text-lg leading-relaxed max-w-xl">
            Venez nous rendre visite en boutique à Woluwe-Saint-Lambert, ou
            écrivez-nous. Nous étudions chaque projet avec plaisir et sans
            engagement.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 px-8 py-4 bg-zinc-900 text-white text-[12px] tracking-[0.18em] uppercase font-semibold hover:bg-zinc-800 transition-colors duration-300 shrink-0"
          >
            Nous contacter
            <svg
              className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
