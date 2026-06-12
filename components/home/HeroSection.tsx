'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { HeroButton } from '@/components/ui/HeroButton';

export type HeroProduct = {
  slug: string;
  name: string;
  imageUrl: string | null;
};

type HeroSectionProps = {
  products: HeroProduct[];
};

function ArrowBadge() {
  return (
    <div className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center pointer-events-none">
      <svg
        className="w-3.5 h-3.5 text-zinc-900"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M7 17L17 7M17 7H7M17 7v10"
        />
      </svg>
    </div>
  );
}

export function HeroSection({ products }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLAnchorElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const image3Ref = useRef<HTMLAnchorElement>(null);
  const overlay1Ref = useRef<HTMLDivElement>(null);
  const overlay2Ref = useRef<HTMLDivElement>(null);
  const overlay3Ref = useRef<HTMLDivElement>(null);
  const overlineRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);

  // ── GSAP entry animation ──────────────────────────────
  // Images are always visible; white overlays fade out so the browser can
  // identify the LCP candidate without waiting for JS to fire.
  useGSAP(
    () => {
      const overlay1 = overlay1Ref.current;
      const overlay2 = overlay2Ref.current;
      const overlay3 = overlay3Ref.current;
      const overline = overlineRef.current;
      const heading = headingRef.current;
      const body = bodyRef.current;
      const cta = ctaRef.current;
      if (
        !overlay1 ||
        !overlay2 ||
        !overlay3 ||
        !overline ||
        !heading ||
        !body ||
        !cta
      )
        return;

      gsap.set([overline, heading, body, cta], { y: 28 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Fade out overlays to reveal images — tiles stagger in progressively
      tl.to(overlay1, { opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.05)
        .to(overlay2, { opacity: 0, duration: 0.85, ease: 'power2.out' }, 0.15)
        .to(overlay3, { opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.25)
        .to(overline, { opacity: 1, y: 0, duration: 0.65 }, 0.35)
        .to(heading, { opacity: 1, y: 0, duration: 0.9 }, 0.5)
        .to(body, { opacity: 1, y: 0, duration: 0.7 }, 0.7)
        .to(cta, { opacity: 1, y: 0, duration: 0.65 }, 0.85);
    },
    { scope: containerRef }
  );

  // ── Carousel auto-advance ─────────────────────────────
  useEffect(() => {
    if (products.length < 2) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % products.length),
      3500
    );
    return () => clearInterval(id);
  }, [products.length]);

  const activeProduct = products[active];

  return (
    <div
      ref={containerRef}
      className="container mx-auto max-w-[1440px] px-6 md:px-10 mb-10 min-h-[calc(100vh-10rem)]"
    >
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[2.5fr_3fr]">
        {/* ── Images mosaic ─────────────────────────────── */}
        <div className="order-2 w-full lg:order-1">
          <div className="relative mx-auto aspect-4/5 w-full max-w-166.5 lg:mx-0">
            <div className="absolute inset-0 grid grid-cols-[14.7%_47.29%_14.7%_14.7%] grid-rows-[34.7%_26.28%_34.7%] gap-x-[2.85%] gap-y-[2.32%]">
              {/* ── Image 1 — Product carousel ── */}
              <Link
                ref={image1Ref}
                href={
                  activeProduct
                    ? `/produits/${activeProduct.slug}`
                    : '/produits'
                }
                className="group relative col-[1/3] row-[1/3] overflow-hidden rounded-[4vw] bg-zinc-200 md:rounded-[3vw] lg:rounded-[1.5vw] xl:rounded-2xl"
              >
                {products.length > 0 ? (
                  products.map((product, i) => (
                    <div
                      key={product.slug}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        i === active ? 'opacity-100 z-10' : 'opacity-0 z-0'
                      }`}
                    >
                      {product.imageUrl && (
                        <Image
                          fill
                          priority={i === 0}
                          src={product.imageUrl}
                          alt={product.name}
                          sizes="(min-width: 1024px) 30vw, 60vw"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      )}
                    </div>
                  ))
                ) : (
                  <Image
                    fill
                    priority
                    src="/images/agenda.avif"
                    alt="Nos produits — Papeterie Anglaise"
                    sizes="(min-width: 1024px) 30vw, 60vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
                <div className="absolute inset-0 z-10 bg-zinc-900/0 group-hover:bg-zinc-900/8 transition-colors duration-500" />
                {/* LCP overlay — image visible to browser; overlay fades out via GSAP */}
                <div
                  ref={overlay1Ref}
                  className="absolute inset-0 z-[15] bg-zinc-200 pointer-events-none"
                />
                {/* Label — active product name */}
                <div className="absolute bottom-0 left-0 right-0 z-20 bg-linear-to-t from-black/55 to-transparent px-3 pt-10 pb-3 pointer-events-none">
                  <p className="text-[12px] tracking-[0.18em] uppercase text-white/90 truncate">
                    Notre sélection
                  </p>
                </div>
                <ArrowBadge />
              </Link>

              {/* ── Image 2 — Static, hover only ── */}
              <div
                ref={image2Ref}
                className="group relative col-[3/5] row-[2/3] overflow-hidden rounded-[4vw] bg-zinc-100 md:rounded-[3vw] lg:rounded-[1.5vw] xl:rounded-2xl"
              >
                <Image
                  fill
                  src="/images/calendar.avif"
                  alt="Papeterie fine et impression typographique"
                  sizes="(min-width: 1024px) 14vw, 28vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* LCP overlay */}
                <div
                  ref={overlay2Ref}
                  className="absolute inset-0 bg-zinc-100 pointer-events-none"
                />
                <div className="absolute inset-0 bg-zinc-900/0 group-hover:bg-zinc-900/8 transition-colors duration-500" />
              </div>

              {/* ── Image 3 — Services link ── */}
              <Link
                ref={image3Ref}
                href="/services"
                className="group relative col-[2/4] row-[3/4] overflow-hidden rounded-[4vw] bg-zinc-300 md:rounded-[3vw] lg:rounded-[1.5vw] xl:rounded-2xl"
              >
                <Image
                  fill
                  src="/images/letterpress.webp"
                  alt="Nos services d'impression artisanale"
                  sizes="(min-width: 1024px) 22vw, 44vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 z-10 bg-zinc-900/0 group-hover:bg-zinc-900/8 transition-colors duration-500" />
                {/* LCP overlay */}
                <div
                  ref={overlay3Ref}
                  className="absolute inset-0 z-[15] bg-zinc-300 pointer-events-none"
                />
                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 z-20 bg-linear-to-t from-black/55 to-transparent px-3 pt-10 pb-3 pointer-events-none">
                  <p className="text-[12px] tracking-[0.18em] uppercase text-white/90 truncate">
                    Impressions artisanales
                  </p>
                </div>
                <ArrowBadge />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Text ──────────────────────────────────────── */}
        <div className="order-1 flex w-full flex-col gap-10 lg:order-2">
          <div className="flex flex-col gap-6">
            <p
              ref={overlineRef}
              className="text-[14px] tracking-[0.25em] uppercase text-zinc-500 opacity-0"
            >
              Bruxelles — Depuis 1872
            </p>
            <h1
              ref={headingRef}
              className="font-serif text-5xl text-black leading-tight tracking-tight lg:text-6xl xl:text-[5rem] opacity-0"
            >
              L&apos;art de la papeterie,
              <br />
              façonnée à Bruxelles
            </h1>
          </div>
          <p
            ref={bodyRef}
            className="text-lg text-zinc-500 leading-relaxed lg:text-xl opacity-0"
          >
            Une papeterie artisanale au service de vos moments les plus
            importants. Du faire-part à la carte de visite, chaque pièce est
            façonnée avec soin.
          </p>
          <div ref={ctaRef} className="flex flex-wrap gap-4 opacity-0">
            <HeroButton
              href="/services"
              label="Nos services"
              variant="primary"
            />
            <HeroButton
              href="/contact"
              label="Nous contacter"
              variant="secondary"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
