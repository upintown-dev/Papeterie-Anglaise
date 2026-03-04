'use client';

import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { techniques } from './data';

gsap.registerPlugin(ScrollTrigger);

export function ServicesTechniques() {
  const headerRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      // Header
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

      // Animate each row as a single unit — one ScrollTrigger per row
      rowRefs.current.filter(Boolean).forEach((row) => {
        gsap.fromTo(
          row!,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: row!,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    },
    { scope: rowsRef }
  );

  return (
    <>
      {/* Header */}
      <div
        id="techniques"
        ref={headerRef}
        className="py-20 md:py-24 border-t border-zinc-200 opacity-0"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-zinc-400 mb-5">
                Procédés artisanaux
              </p>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-zinc-950 tracking-tight leading-[1.05]">
                Nos techniques
                <br />
                d&apos;impression
              </h2>
            </div>
            <p className="text-zinc-500 leading-relaxed max-w-xs text-sm">
              Six procédés maîtrisés par nos imprimeurs, héritiers d&apos;un
              savoir-faire transmis depuis 150 ans à Bruxelles.
            </p>
          </div>
        </div>
      </div>

      {/* Rows */}
      <section
        ref={rowsRef}
        className="bg-zinc-50 border-t border-zinc-100 divide-y divide-zinc-100"
      >
        {techniques.map((tech, i) => {
          const isEven = i % 2 === 0;
          return (
            <div
              key={tech.index}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              className="grid grid-cols-1 lg:grid-cols-2 opacity-0"
            >
              {/* Image panel */}
              <div
                className={`relative overflow-hidden bg-zinc-50 min-h-[260px] lg:min-h-[480px] ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <Image
                  fill
                  src={tech.image}
                  alt={tech.alt}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Text panel */}
              <div
                className={`flex flex-col justify-center px-8 py-14 lg:px-16 lg:py-20 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="max-w-[420px] lg:mx-auto xl:mx-0">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="font-serif text-[80px] lg:text-[92px] leading-none text-zinc-900 tabular-nums select-none">
                      {tech.index}
                    </span>
                    <div className="h-px flex-1 bg-zinc-200" />
                    <span className="text-[9px] tracking-[0.22em] uppercase text-zinc-400">
                      Procédé
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl md:text-4xl tracking-tight text-zinc-950 mb-5 leading-snug">
                    {tech.name}
                  </h3>

                  <p className="text-zinc-500 leading-relaxed mb-8">
                    {tech.pitch}
                  </p>

                  <div className="flex items-start gap-3 pt-5 border-t border-zinc-100">
                    <span className="text-[10px] tracking-[0.22em] uppercase text-zinc-400 shrink-0 mt-px">
                      Idéal pour
                    </span>
                    <span className="text-sm text-zinc-600 leading-snug">
                      {tech.ideal}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
