'use client';

import Link from 'next/link';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroButton } from '@/components/ui/HeroButton';
import { finitions } from './data';

gsap.registerPlugin(ScrollTrigger);

export function ServicesClosing() {
  const sectionRef = useRef<HTMLElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const cols = colRefs.current.filter(Boolean) as HTMLDivElement[];
      if (cols.length) {
        gsap.fromTo(
          cols,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            stagger: 0.18,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="border-t border-zinc-200 py-28 md:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Finitions */}
          <div
            ref={(el) => {
              colRefs.current[0] = el;
            }}
            className="opacity-0"
          >
            <p className="text-[10px] tracking-[0.25em] uppercase text-zinc-400 mb-8">
              Finitions disponibles
            </p>
            <div className="flex flex-col border-t border-zinc-100">
              {finitions.map((f, i) => (
                <div
                  key={f}
                  className="flex items-center gap-5 py-4 border-b border-zinc-100"
                >
                  <span className="text-[10px] tabular-nums text-zinc-300 font-light shrink-0">
                    0{i + 1}
                  </span>
                  <span className="text-sm text-zinc-700">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div
            ref={(el) => {
              colRefs.current[1] = el;
            }}
            className="opacity-0"
          >
            <p className="text-[10px] tracking-[0.25em] uppercase text-zinc-400 mb-6">
              Démarrer un projet
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-zinc-950 leading-snug tracking-tight mb-6">
              Chaque commande commence
              <br />
              par une conversation
            </h2>
            <p className="text-zinc-500 leading-relaxed mb-10 text-sm">
              Venez nous rendre visite en boutique à Woluwe-Saint-Lambert ou
              écrivez-nous. Nous étudions votre projet avec plaisir et sans
              engagement, et vous orientons vers les choix les plus adaptés.
            </p>
            <div className="flex flex-wrap gap-3">
              <HeroButton
                href="/contact"
                label="Nous contacter"
                variant="primary"
              />
              <Link
                href="/produits"
                className="bg-zinc-50 border border-zinc-200 text-black px-7 py-4 rounded-full text-sm font-medium hover:border-zinc-300 hover:bg-zinc-100 transition-colors duration-200"
              >
                Voir nos produits
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
