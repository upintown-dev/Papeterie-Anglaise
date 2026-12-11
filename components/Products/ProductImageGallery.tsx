'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Product } from '@/payload-types';
import { getProductMedia, toRelativeUrl } from '@/lib/product-utils';

export function ProductImageGallery({ product }: { product: Product }) {
  const images = getProductMedia(product).map((media) => ({
    id: media.id,
    alt: media.alt || product.name,
    url: toRelativeUrl(
      media.sizes?.tablet?.url ?? media.sizes?.card?.url ?? media.url
    ),
  }));
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-[3/4] bg-zinc-100 flex items-center justify-center">
        <span className="font-serif text-[10rem] text-zinc-200 leading-none select-none">
          &
        </span>
      </div>
    );
  }

  const { url: activeUrl, alt: activeAlt } = images[activeIndex];

  return (
    <>
      {/* Desktop: thumbnails column left + main image */}
      <div className="flex gap-3 xl:gap-4">
        {images.length > 1 && (
          <div className="hidden lg:flex flex-col gap-2 w-16 xl:w-[4.5rem] shrink-0">
            {images.map(({ id, url, alt }, i) => {
              return (
                <button
                  key={id}
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Image ${i + 1}`}
                  className={`relative aspect-square overflow-hidden bg-zinc-100 transition-all duration-200 ${
                    i === activeIndex
                      ? 'ring-1 ring-zinc-900'
                      : 'opacity-40 hover:opacity-90'
                  }`}
                >
                  {url && (
                    <Image
                      src={url}
                      alt={alt}
                      fill
                      className="object-cover"
                      sizes="72px"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Main image */}
        <div className="flex-1 relative aspect-[3/4] max-h-[72vh] overflow-hidden bg-zinc-100">
          {activeUrl && (
            <Image
              src={activeUrl}
              alt={activeAlt}
              fill
              priority
              className="object-cover transition-opacity duration-300"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          )}

          {/* Counter — mobile only */}
          {images.length > 1 && (
            <span className="lg:hidden absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm text-[10px] tracking-[0.15em] text-zinc-700 px-2.5 py-1.5 uppercase">
              {activeIndex + 1} / {images.length}
            </span>
          )}
        </div>
      </div>

      {/* Mobile: horizontal thumbnail strip */}
      {images.length > 1 && (
        <div className="lg:hidden flex gap-2 mt-3 overflow-x-auto no-scrollbar pb-0.5">
          {images.map(({ id, url, alt }, i) => {
            return (
              <button
                key={id}
                onClick={() => setActiveIndex(i)}
                aria-label={`Image ${i + 1}`}
                className={`relative aspect-square w-14 shrink-0 overflow-hidden bg-zinc-100 transition-all duration-200 ${
                  i === activeIndex
                    ? 'ring-1 ring-zinc-900'
                    : 'opacity-40 hover:opacity-90'
                }`}
              >
                {url && (
                  <Image
                    src={url}
                    alt={alt}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
