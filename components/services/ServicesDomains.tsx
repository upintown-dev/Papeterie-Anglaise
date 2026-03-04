'use client';

import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usageCategories } from './data';

gsap.registerPlugin(ScrollTrigger);

const ArrowIcon = () => (
  <svg
    className="w-3 h-3 text-zinc-300 shrink-0"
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
);

export function ServicesDomains() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      // Header fade-in
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // Cards — stagger all at once from a single trigger on the grid
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: { trigger: cards[0], start: 'top 88%', once: true },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 opacity-0"
        >
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-zinc-400 mb-4">
              Ce que nous réalisons
            </p>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-zinc-950 leading-[1.05]">
              Nos domaines
              <br />
              d&apos;expertise
            </h2>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed max-w-[280px]">
            Trois familles d&apos;usages, chacune accompagnée d&apos;une
            attention particulière portée à votre projet.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {/* ── Card 1 — large, col-span-2 ── */}
          <div
            ref={(el) => {
              cardsRef.current[0] = el;
            }}
            className="group rounded-3xl overflow-hidden bg-white border border-zinc-100 lg:col-span-2 opacity-0"
          >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] h-full">
              {/* Content */}
              <div className="flex flex-col justify-between p-7 lg:p-9 order-2 md:order-1">
                <div>
                  <span className="text-[9px] tracking-[0.24em] uppercase text-zinc-400 mb-5 block">
                    {usageCategories[0].index}
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl tracking-tight text-zinc-950 mb-3 leading-snug">
                    {usageCategories[0].label}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed mb-6">
                    {usageCategories[0].description}
                  </p>
                  <div className="flex flex-col border-t border-zinc-100">
                    {usageCategories[0].items.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-4 py-3 border-b border-zinc-100"
                      >
                        <ArrowIcon />
                        <span className="text-sm text-zinc-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Image */}
              <div className="relative overflow-hidden aspect-video md:aspect-auto min-h-[220px] order-1 md:order-2">
                <Image
                  fill
                  src={usageCategories[0].image}
                  alt={usageCategories[0].alt}
                  sizes="(min-width: 1024px) 32vw, (min-width: 768px) 45vw, 95vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>

          {/* ── Card 2 ── */}
          <div
            ref={(el) => {
              cardsRef.current[1] = el;
            }}
            className="group flex flex-col rounded-3xl overflow-hidden bg-white border border-zinc-100 opacity-0"
          >
            {/* Image */}
            <div className="relative overflow-hidden aspect-4/3">
              <Image
                fill
                src={usageCategories[1].image}
                alt={usageCategories[1].alt}
                sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 95vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
              <span className="absolute top-4 left-4 text-[9px] tracking-[0.24em] uppercase text-white/80 bg-black/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                {usageCategories[1].index}
              </span>
            </div>
            {/* Content */}
            <div className="flex flex-col flex-1 p-6 lg:p-7">
              <h3 className="font-serif text-xl md:text-2xl tracking-tight text-zinc-950 mb-2 leading-snug">
                {usageCategories[1].label}
              </h3>
              <p className="text-sm text-zinc-500 leading-relaxed mb-5">
                {usageCategories[1].description}
              </p>
              <div className="flex flex-col border-t border-zinc-100 mt-auto">
                {usageCategories[1].items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 py-2.5 border-b border-zinc-100"
                  >
                    <ArrowIcon />
                    <span className="text-sm text-zinc-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Card 3 — full width with image right ── */}
          <div
            ref={(el) => {
              cardsRef.current[2] = el;
            }}
            className="group rounded-3xl overflow-hidden bg-white border border-zinc-100 lg:col-span-3 flex flex-col lg:flex-row opacity-0"
          >
            {/* Content (left side on desktop) */}
            <div className="flex flex-col justify-between p-6 lg:p-9 flex-1 order-2 lg:order-1">
              <div>
                <span className="text-[9px] tracking-[0.24em] uppercase text-zinc-400 mb-5 block">
                  {usageCategories[2].index}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl tracking-tight text-zinc-950 mb-3 leading-snug">
                  {usageCategories[2].label}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed mb-6">
                  {usageCategories[2].description}
                </p>
                <div className="flex flex-col border-t border-zinc-100">
                  {usageCategories[2].items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 py-3 border-b border-zinc-100"
                    >
                      <ArrowIcon />
                      <span className="text-sm text-zinc-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Image (right side on desktop) */}
            <div className="relative overflow-hidden aspect-4/3 lg:aspect-auto lg:w-[46%] min-h-[220px] order-1 lg:order-2">
              <Image
                fill
                src={usageCategories[2].image}
                alt={usageCategories[2].alt}
                sizes="(min-width: 1024px) 44vw, 95vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent pointer-events-none" />
              <span className="absolute top-4 left-4 text-[9px] tracking-[0.24em] uppercase text-white/80 bg-black/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                {usageCategories[2].index}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
