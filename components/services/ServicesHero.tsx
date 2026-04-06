'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { HeroButton } from '@/components/ui/HeroButton';

export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (textRef.current) {
        const children = Array.from(textRef.current.children) as HTMLElement[];
        gsap.set(children, { y: 18 });
        gsap.to(children, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.13,
          ease: 'power2.out',
          delay: 0.25,
        });
      }

      // Fade the overlay out instead of fading in the container — keeps the
      // image visible to the browser for LCP measurement from the first paint.
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 1.4,
          ease: 'power2.out',
          delay: 0.1,
        });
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
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-10 lg:gap-14 items-center">
          {/* Text column */}
          <div ref={textRef} className="flex flex-col gap-7 order-2 lg:order-1">
            <p className="text-[14px] tracking-[0.28em] uppercase text-zinc-500 opacity-0">
              Papeterie Artisanale · Bruxelles · Depuis 1872
            </p>

            <h1
              className="font-serif tracking-tight leading-[0.94] text-zinc-950 opacity-0"
              style={{ fontSize: 'clamp(3rem, 7.5vw, 6rem)' }}
            >
              Impressions
              <br />
              artisanales à Bruxelles
            </h1>

            <p className="text-zinc-500 leading-relaxed max-w-[420px] opacity-0">
              De la première idée à la pièce finale, notre atelier bruxellois
              met à votre disposition des techniques artisanales et un regard
              attentif sur chaque détail.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-1 opacity-0">
              <HeroButton
                href="/contact"
                label="Démarrer un projet"
                variant="primary"
              />
            </div>
          </div>

          {/* Image column — hidden on mobile, visible on tablet and up */}
          <div
            ref={imageRef}
            className="hidden md:block order-1 lg:order-2 relative aspect-4/5 lg:aspect-auto lg:h-[620px] rounded-3xl overflow-hidden bg-zinc-100"
          >
            <Image
              fill
              priority
              src="/images/services-example.jpg"
              alt="Atelier d'impression artisanale — Papeterie Anglaise Bruxelles"
              sizes="(min-width: 1024px) 55vw, 92vw"
              className="object-cover object-center"
              style={{
                objectPosition: 'center center',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                position: 'absolute',
              }}
            />
            {/* LCP overlay — fades out via GSAP, image always visible to browser */}
            <div
              ref={overlayRef}
              className="absolute inset-0 bg-zinc-100 pointer-events-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
