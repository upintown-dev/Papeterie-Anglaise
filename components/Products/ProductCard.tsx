'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import type { Product } from '@/payload-types';
import {
  getMainImage,
  getProductPrice,
  formatPrice,
} from '@/lib/product-utils';

interface ProductCardProps {
  product: Product;
}

function getCategoryName(product: Product): string {
  const cat = product.category;
  if (!cat || typeof cat === 'number') return '';
  return cat.name ?? '';
}

export function ProductCard({ product }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  const imageUrl = getMainImage(product);
  const price = getProductPrice(product);
  const categoryName = getCategoryName(product);

  useEffect(() => {
    const card = cardRef.current;
    const image = imageRef.current;
    const info = infoRef.current;
    const reveal = revealRef.current;

    if (!card || !image || !info || !reveal) return;

    // Entrance animation
    gsap.fromTo(
      card,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top bottom-=100',
          toggleActions: 'play none none none',
        },
      }
    );

    const onMouseEnter = () => {
      gsap.to(image, { scale: 1.05, duration: 1.2, ease: 'power2.out' });
      gsap.to(reveal, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
    };

    const onMouseLeave = () => {
      gsap.to(image, { scale: 1, duration: 1.2, ease: 'power2.out' });
      gsap.to(reveal, { opacity: 0, y: 10, duration: 0.6, ease: 'power3.out' });
    };

    card.addEventListener('mouseenter', onMouseEnter);
    card.addEventListener('mouseleave', onMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', onMouseEnter);
      card.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div ref={cardRef} className="group flex flex-col w-full h-full">
      <Link
        href={`/produits/${product.slug}`}
        className="relative block w-full h-full"
        aria-label={`View ${product.name}`}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-200">
          <div ref={imageRef} className="relative w-full h-full">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={false}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-zinc-100">
                <span className="text-[10px] uppercase tracking-widest text-zinc-400">
                  No Image
                </span>
              </div>
            )}
          </div>

          {/* Hover Reveal Overlay */}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <div
            ref={revealRef}
            className="absolute bottom-6 left-6 right-6 opacity-0 translate-y-2 pointer-events-none hidden md:block"
          >
            <div className="bg-white/90 backdrop-blur-sm px-6 py-3 text-center border border-zinc-200">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-900">
                Découvrir
              </span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div
          ref={infoRef}
          className="flex flex-col pt-6 pb-2 border-b border-zinc-200/60"
        >
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-serif text-zinc-900 leading-tight tracking-tight">
                {product.name}
              </h3>
              {categoryName && (
                <p className="text-[10px] md:text-[11px] text-zinc-400 uppercase tracking-[0.2em] mt-2 font-medium">
                  {categoryName}
                </p>
              )}
            </div>
            <div className="flex flex-col items-end">
              <span className="text-base md:text-lg font-medium text-zinc-900 tabular-nums">
                {formatPrice(price)}
              </span>
              {product.hasVariants && (
                <span className="text-[9px] text-zinc-400 uppercase tracking-wider mt-1">
                  À partir de
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
