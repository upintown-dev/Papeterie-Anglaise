'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrandsMarquee } from './BrandsMarquee';
import { GradientOverlay } from '@/components/ui/GradientOverlay';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function BrandsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const linkRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const overline = overlineRef.current;
      const heading = headingRef.current;
      const body = bodyRef.current;
      const link = linkRef.current;
      const image = imageRef.current;
      if (!overline || !heading || !body || !link || !image) return;

      gsap.set([overline, heading, body, link], { y: 24 });
      gsap.set(image, { scale: 0.97 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.to(
        image,
        { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' },
        0
      )
        .to(overline, { opacity: 1, y: 0, duration: 0.65 }, 0.15)
        .to(heading, { opacity: 1, y: 0, duration: 0.9 }, 0.3)
        .to(body, { opacity: 1, y: 0, duration: 0.7 }, 0.5)
        .to(link, { opacity: 1, y: 0, duration: 0.65 }, 0.65);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative py-8 lg:py-16 overflow-hidden"
    >
      <GradientOverlay position="left" />
      <div className="container mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-0 items-center overflow-hidden">
          <div
            ref={imageRef}
            className="relative aspect-4/5 sm:aspect-video lg:aspect-auto lg:min-h-[700px] w-full overflow-hidden rounded-2xl lg:rounded-none lg:order-last opacity-0"
          >
            <Image
              fill
              src="/images/products.jpg"
              alt="Papeterie fine"
              className="object-cover object-center rounded-2xl"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>

          <div className="flex flex-col justify-center lg:pr-16 xl:pr-24 min-w-0 overflow-hidden">
            <div className="space-y-6 lg:space-y-8">
              <p
                ref={overlineRef}
                className="text-[12px] lg:text-[14px] tracking-[0.3em] uppercase text-zinc-400 opacity-0"
              >
                Nos partenaires
              </p>

              <h2
                ref={headingRef}
                className="font-serif text-3xl md:text-4xl xl:text-5xl leading-[1.15] tracking-tight text-zinc-900 opacity-0"
              >
                Des marques d&apos;exception,
                <br className="hidden sm:block" /> choisies avec exigence
              </h2>

              <p
                ref={bodyRef}
                className="text-zinc-500 text-base lg:text-lg leading-relaxed max-w-prose opacity-0"
              >
                Depuis plus de 150 ans, nous sélectionnons nos fournisseurs avec
                la même rigueur que celle que nous appliquons à notre propre
                métier.
              </p>

              <div ref={linkRef} className="opacity-0">
                <Link
                  href="/produits"
                  className="group inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase font-medium text-zinc-800 hover:text-black transition-colors"
                >
                  <span className="border-b border-zinc-300 group-hover:border-black pb-1 transition-colors">
                    Découvrir nos produits
                  </span>
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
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

              <div className="-mx-4 md:-mx-6 lg:mx-0 overflow-hidden">
                <BrandsMarquee />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
