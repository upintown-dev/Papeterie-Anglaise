'use client';

import Link from 'next/link';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const content = contentRef.current;
      if (!content) return;

      const children = Array.from(content.children);
      gsap.set(children, { opacity: 0, y: 28 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          defaults: { ease: 'power3.out' },
        })
        .to(children, { opacity: 1, y: 0, duration: 0.75, stagger: 0.12 });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="bg-zinc-200 relative overflow-hidden py-24 lg:py-36"
    >
      {/* Decorative ampersand */}
      <span
        className="pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2 font-serif leading-none text-white"
        style={{ fontSize: 'clamp(12rem, 25vw, 22rem)' }}
        aria-hidden
      >
        &amp;
      </span>

      <div className="container mx-auto max-w-[1440px] px-6 md:px-10 relative z-10">
        <div ref={contentRef} className="max-w-2xl flex flex-col gap-8">
          <p className="text-[11px] tracking-[0.25em] uppercase text-zinc-500 font-semibold">
            Démarrer un projet
          </p>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-zinc-900 leading-tight tracking-tight">
            Parlons de
            <br />
            votre projet
          </h2>

          <p className="text-zinc-400 text-base lg:text-lg leading-relaxed max-w-md">
            Venez nous rendre visite en boutique à Woluwe-Saint-Lambert, ou
            écrivez-nous. Nous étudions chaque projet avec plaisir et sans
            engagement.
          </p>

          <div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-4 px-8 py-4 bg-zinc-900 text-white text-[12px] tracking-[0.18em] uppercase font-semibold hover:bg-zinc-800 transition-colors duration-300"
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
      </div>
    </section>
  );
}
