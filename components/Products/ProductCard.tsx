import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/payload-types';
import { toRelativeUrl } from '@/lib/product-utils';

function getMainImage(product: Product): { url: string; alt: string } | null {
  const first = product.images?.[0];
  if (!first) return null;
  const media = first.image;
  if (!media || typeof media === 'number') return null;
  const url = toRelativeUrl(media.sizes?.card?.url ?? media.sizes?.tablet?.url ?? media.url);
  if (!url) return null;
  return { url, alt: first.alt ?? product.name };
}

function getCategoryName(product: Product): string | null {
  const { category } = product;
  if (!category || typeof category === 'number') return null;
  return category.name;
}

export function ProductCard({ product }: { product: Product }) {
  const image = getMainImage(product);
  const categoryName = getCategoryName(product);
  const price = new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(product.price ?? 0);

  return (
    <Link href={`/produits/${product.slug}`} className="group block">
      {/* Image */}
      <div className="relative aspect-3/4 overflow-hidden bg-zinc-100 mb-5">
        {image ? (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-serif text-[8rem] text-zinc-200 leading-none select-none">
              &
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-zinc-900/0 group-hover:bg-zinc-900/6 transition-colors duration-500" />

        <div className="absolute bottom-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/95 shadow-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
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
      </div>

      {/* Text */}
      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-3 min-w-0">
          <p className="font-serif text-zinc-900 text-[1.05rem] leading-snug tracking-tight group-hover:text-primary transition-colors duration-300 line-clamp-2 min-w-0 wrap-break-word">
            {product.name}
          </p>
          <span className="shrink-0 text-sm text-zinc-600 tabular-nums font-light">
            {product.hasVariants ? `Dès ${price}` : price}
          </span>
        </div>

        {categoryName && (
          <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500">
            {categoryName}
          </p>
        )}
      </div>
    </Link>
  );
}
