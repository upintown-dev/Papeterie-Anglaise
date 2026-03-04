'use client';

import Link from 'next/link';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const topBar = topBarRef.current;
      const heading = headingRef.current;
      const divider = dividerRef.current;
      const body = bodyRef.current;
      if (!topBar || !heading || !divider || !body) return;

      const bodyChildren = Array.from(body.children);

      gsap.set([topBar, heading, ...bodyChildren], { y: 24 });
      gsap.set(divider, { scaleX: 0, transformOrigin: 'left center' });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })
        .to(topBar, { opacity: 1, y: 0, duration: 0.65 })
        .to(heading, { opacity: 1, y: 0, duration: 0.95 }, 0.15)
        .to(divider, { scaleX: 1, duration: 0.85, ease: 'power2.inOut' }, 0.55)
        .to(
          bodyChildren,
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 },
          0.65
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 lg:py-36 border-t border-zinc-100"
    >
      <div className="container mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Top bar */}
        <div
          ref={topBarRef}
          className="flex items-center justify-between mb-16 lg:mb-24 opacity-0"
        >
          <p className="text-[11px] tracking-[0.3em] uppercase text-zinc-400 font-semibold">
            Démarrer un projet
          </p>
          <p className="text-[11px] tracking-[0.25em] uppercase text-zinc-400">
            Bruxelles — Depuis 1870
          </p>
        </div>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] text-zinc-900 leading-[1.05] tracking-tight mb-12 lg:mb-16 opacity-0"
        >
          Parlons de
          <br />
          votre projet
        </h2>

        {/* Animated divider */}
        <div
          ref={dividerRef}
          className="w-full h-px bg-zinc-200 mb-12 lg:mb-16"
        />

        {/* Body + CTA */}
        <div
          ref={bodyRef}
          className="grid grid-cols-1 lg:grid-cols-[1fr_auto] items-end gap-10 lg:gap-16"
        >
          <p className="text-zinc-500 text-base lg:text-lg leading-relaxed max-w-xl opacity-0">
            Venez nous rendre visite en boutique à Woluwe-Saint-Lambert, ou
            écrivez-nous. Nous étudions chaque projet avec plaisir et sans
            engagement.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-4 px-8 py-4 bg-zinc-900 text-white text-[12px] tracking-[0.18em] uppercase font-semibold hover:bg-zinc-800 transition-colors duration-300 shrink-0 opacity-0"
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
