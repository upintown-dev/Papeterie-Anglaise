'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { GradientOverlay } from '@/components/ui/GradientOverlay';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categories = [
  {
    index: '01',
    label: 'Cérémonies & Événements',
    items: [
      'Faire-part de mariage & naissance',
      "Cartons d'invitation",
      'Menus & cartons de table',
      'Livrets de messe',
      'Souvenirs de communion',
    ],
  },
  {
    index: '02',
    label: 'Correspondance Personnelle',
    items: [
      'Cartes de correspondance',
      'Cartons de compliments',
      'Cartes de remerciement',
    ],
  },
  {
    index: '03',
    label: 'Identité Professionnelle',
    items: ['Cartes de visite', 'Entêtes de lettre', 'Enveloppes assorties'],
  },
];

const techniques = [
  'Typographie',
  'Thermorelief',
  'Taille douce',
  'Timbrage',
  'Gaufrage',
  'Letterpress',
];

export function ServicesPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const header = headerRef.current;
      const rows = rowsRef.current.filter(Boolean);
      const footer = footerRef.current;
      if (!header || !rows.length || !footer) return;

      gsap.set(header, { opacity: 0, y: 20 });
      gsap.set(rows, { opacity: 0, y: 16 });
      gsap.set(footer, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.to(header, { opacity: 1, y: 0, duration: 0.65 })
        .to(rows, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, 0.2)
        .to(footer, { opacity: 1, duration: 0.5 }, 0.55);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative py-16 lg:py-24 border-t border-zinc-100 overflow-hidden"
    >
      <GradientOverlay position="right" />
      <div className="container mx-auto max-w-[1440px] px-6 md:px-10 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="grid grid-cols-1 lg:grid-cols-[1fr_auto] items-end gap-6 mb-14"
        >
          <div className="flex flex-col gap-3">
            <p className="text-[11px] tracking-[0.25em] uppercase text-zinc-400 font-semibold">
              Nos services d&apos;impression
            </p>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-zinc-900 leading-snug">
              Une papeterie taillée
              <br className="hidden sm:block" /> pour chaque occasion
            </h2>
          </div>
          <p className="text-zinc-500 text-sm leading-relaxed max-w-xs lg:text-right">
            De l&apos;idée au produit fini, notre atelier bruxellois vous
            accompagne avec des techniques rares, maîtrisées depuis 150 ans.
          </p>
        </div>

        {/* Category rows */}
        <div className="flex flex-col border-t border-zinc-100">
          {categories.map((cat, i) => (
            <div
              key={cat.index}
              ref={(el) => {
                rowsRef.current[i] = el;
              }}
              className="grid grid-cols-[2.5rem_1fr] lg:grid-cols-[2.5rem_13rem_1fr] items-start gap-x-6 lg:gap-x-10 py-8 border-b border-zinc-100"
            >
              {/* Index */}
              <span className="font-serif text-xl text-zinc-300 leading-none select-none pt-0.5">
                {cat.index}
              </span>

              {/* Label */}
              <p className="text-base font-semibold text-zinc-900 leading-snug">
                {cat.label}
              </p>

              {/* Items — wraps below label on mobile, 3rd col on desktop */}
              <ul className="col-start-2 lg:col-start-3 flex flex-wrap gap-x-2 gap-y-2 mt-3 lg:mt-0">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="text-[13px] text-zinc-600 px-3 py-1 leading-none"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Techniques + CTA */}
        <div
          ref={footerRef}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-8"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-semibold">
              Techniques
            </span>
            {techniques.map((t) => (
              <span key={t} className="text-[12px] text-zinc-500 tracking-wide">
                {t}
              </span>
            ))}
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase font-medium text-zinc-700 hover:text-black transition-colors shrink-0"
          >
            <span className="border-b border-zinc-400 group-hover:border-black pb-0.5 transition-colors">
              Voir tous nos services
            </span>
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
