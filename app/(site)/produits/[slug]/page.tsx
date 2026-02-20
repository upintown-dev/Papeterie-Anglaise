import { notFound } from 'next/navigation';
import { getPayload } from 'payload';
import config from '@/payload.config';
import type { Product } from '@/payload-types';
import {
  getMainImage,
  getProductPrice,
  getProductPriceRange,
  formatPrice,
  getProductImages,
} from '@/lib/product-utils';
import Image from 'next/image';
import Link from 'next/link';

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  });
  const product = result.docs[0] as Product | undefined;
  if (!product) return { title: 'Produit non trouvé' };
  return {
    title: `${product.name} - Papeterie Anglaise`,
    description: product.description?.slice(0, 160),
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const payload = await getPayload({ config });
  const result = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  });

  const product = result.docs[0] as Product | undefined;
  if (!product) notFound();

  const imageUrl = getMainImage(product);
  const price = getProductPrice(product);
  const priceRange = getProductPriceRange(product);
  const images = getProductImages(product);
  const categoryName =
    product.category && typeof product.category === 'object'
      ? product.category.name
      : '';

  return (
    <main className="min-h-screen bg-zinc-50 pb-20">
      <div className="container mx-auto max-w-[1200px] px-4 md:px-8 lg:px-12 pt-8">
        <Link
          href="/produits"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-800 transition-colors mb-12"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M9 2L4 7l5 5" />
          </svg>
          Retour aux produits
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="relative aspect-[3/4] bg-zinc-100 rounded-lg overflow-hidden">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-zinc-300 text-sm uppercase tracking-widest">
                Image
              </div>
            )}
          </div>

          <div className="flex flex-col">
            {categoryName && (
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
                {categoryName}
              </p>
            )}
            <h1 className="text-2xl md:text-3xl font-serif font-medium text-zinc-900 mb-4">
              {product.name}
            </h1>

            <div className="text-xl font-serif font-semibold text-primary mb-6">
              {priceRange
                ? `${formatPrice(priceRange.min)} – ${formatPrice(priceRange.max)}`
                : formatPrice(price)}
            </div>

            {product.description && (
              <div className="prose prose-zinc max-w-none text-zinc-600 leading-relaxed">
                {product.description.split('\n').map((p, i) => (
                  <p key={i} className="mb-4">
                    {p}
                  </p>
                ))}
              </div>
            )}

            {images.length > 1 && (
              <div className="mt-12 flex gap-3 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <div
                    key={i}
                    className="relative w-20 h-20 shrink-0 rounded overflow-hidden bg-zinc-100"
                  >
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
