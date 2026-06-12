'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Product, Media } from '@/payload-types';
import { toRelativeUrl } from '@/lib/product-utils';

function getMediaUrl(media: Media | number | null): string | null {
  if (!media || typeof media === 'number') return null;
  return toRelativeUrl(
    media.sizes?.tablet?.url ?? media.sizes?.card?.url ?? media.url ?? null
  );
}

export function ProductImageGallery({ product }: { product: Product }) {
  const images = product.images.filter(
    (img) => img.image && typeof img.image !== 'number'
  );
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

  const activeImage = images[activeIndex];
  const activeUrl = getMediaUrl(activeImage.image as Media);
  const activeAlt = activeImage.alt ?? product.name;

  return (
    <>
      {/* Desktop: thumbnails column left + main image */}
      <div className="flex gap-3 xl:gap-4">
        {images.length > 1 && (
          <div className="hidden lg:flex flex-col gap-2 w-16 xl:w-[4.5rem] shrink-0">
            {images.map((img, i) => {
              const url = getMediaUrl(img.image as Media);
              return (
                <button
                  key={img.id ?? i}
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
                      alt={img.alt ?? product.name}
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
          {images.map((img, i) => {
            const url = getMediaUrl(img.image as Media);
            return (
              <button
                key={img.id ?? i}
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
                    alt={img.alt ?? product.name}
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
