'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { useReveal } from '@/lib/useReveal';
import { BrandsMarquee } from './BrandsMarquee';
import { GradientOverlay } from '@/components/ui/GradientOverlay';

export function BrandsSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useReveal(imageRef);
  useReveal(textRef);

  return (
    <section
      className="relative py-8 lg:py-16 overflow-hidden"
    >
      <GradientOverlay position="left" />
      <div className="container mx-auto max-w-[1440px] px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-0 items-center overflow-hidden">
          <div
            ref={imageRef}
            className="relative aspect-4/5 sm:aspect-video lg:aspect-auto lg:min-h-[700px] w-full overflow-hidden rounded-2xl lg:rounded-none lg:order-last reveal"
          >
            <Image
              fill
              src="/images/products.jpg"
              alt="Papeterie fine"
              className="object-cover object-center rounded-2xl"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>

          <div ref={textRef} className="flex flex-col justify-center lg:pr-16 xl:pr-24 min-w-0 overflow-hidden reveal-stagger">
            <div className="space-y-6 lg:space-y-8">
              <p
                className="text-[12px] lg:text-[14px] tracking-[0.3em] uppercase text-zinc-500"
              >
                Nos partenaires
              </p>

              <h2
                className="font-serif text-3xl md:text-4xl xl:text-5xl leading-[1.15] tracking-tight text-zinc-900"
              >
                Des marques d&apos;exception,
                <br className="hidden sm:block" /> choisies avec exigence
              </h2>

              <p
                className="text-zinc-500 text-base lg:text-lg leading-relaxed max-w-prose"
              >
                Depuis plus de 150 ans, nous sélectionnons nos fournisseurs avec
                la même rigueur que celle que nous appliquons à notre propre
                métier.
              </p>

              <div>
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
