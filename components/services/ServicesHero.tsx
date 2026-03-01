'use client';

import Image from 'next/image';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { HeroButton } from '@/components/ui/HeroButton';

export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (textRef.current) {
        const children = Array.from(textRef.current.children) as HTMLElement[];
        gsap.set(children, { opacity: 0, y: 18 });
        gsap.to(children, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.13,
          ease: 'power2.out',
          delay: 0.25,
        });
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.99 },
          {
            opacity: 1,
            scale: 1,
            duration: 1.4,
            ease: 'power2.out',
            delay: 0.1,
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="min-h-[calc(100svh-5rem)] flex items-center overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-10 lg:gap-14 items-center">
          {/* Text column */}
          <div ref={textRef} className="flex flex-col gap-7 order-2 lg:order-1">
            <p className="text-[14px] tracking-[0.28em] uppercase text-zinc-400">
              Papeterie Artisanale · Bruxelles · Depuis 1870
            </p>

            <h1
              className="font-serif tracking-tight leading-[0.94] text-zinc-950"
              style={{ fontSize: 'clamp(3rem, 7.5vw, 6rem)' }}
            >
              L&apos;impression
              <br />à l&apos;état pur
            </h1>

            <p className="text-zinc-500 leading-relaxed max-w-[420px]">
              De la première idée à la pièce finale, notre atelier bruxellois
              met à votre disposition des techniques artisanales et un regard
              attentif sur chaque détail.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-1">
              <HeroButton
                href="/contact"
                label="Démarrer un projet"
                variant="primary"
              />
            </div>
          </div>

          {/* Image column */}
          <div
            ref={imageRef}
            className="order-1 lg:order-2 relative aspect-4/5 lg:aspect-auto lg:h-[620px] rounded-3xl overflow-hidden bg-zinc-100"
          >
            <Image
              fill
              priority
              src="/images/dessin.avif"
              alt="Atelier d'impression artisanale — Papeterie Anglaise Bruxelles"
              sizes="(min-width: 1024px) 42vw, 92vw"
              className="object-cover object-center"
            />
            {/* Floating badge */}
            <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-sm">
              <p className="text-[9px] tracking-[0.22em] uppercase text-zinc-400 mb-0.5">
                Atelier bruxellois
              </p>
              <p className="text-sm font-serif text-zinc-900 leading-tight">
                Depuis 1870
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
