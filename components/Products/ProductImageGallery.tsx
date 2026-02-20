'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Product, Media } from '@/payload-types';

function getMediaUrl(media: Media | number | null): string | null {
  if (!media || typeof media === 'number') return null;
  return (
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
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative aspect-[3/4] max-h-[68vh] overflow-hidden bg-zinc-100">
        {activeUrl && (
          <Image
            src={activeUrl}
            alt={activeAlt}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, i) => {
            const url = getMediaUrl(img.image as Media);
            return (
              <button
                key={img.id ?? i}
                onClick={() => setActiveIndex(i)}
                className={`relative aspect-square overflow-hidden bg-zinc-100 transition-all duration-300 ${
                  i === activeIndex
                    ? 'ring-1 ring-zinc-900'
                    : 'opacity-40 hover:opacity-100'
                }`}
              >
                {url && (
                  <Image
                    src={url}
                    alt={img.alt ?? product.name}
                    fill
                    className="object-cover"
                    sizes="15vw"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
