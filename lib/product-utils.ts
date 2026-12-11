/**
 * Product and Variant Utility Functions
 * Helper functions for working with products and their variants
 */

import type { Product } from '@/payload-types';

const SERVER_HOST = process.env.NEXT_PUBLIC_SERVER_URL
  ? new URL(process.env.NEXT_PUBLIC_SERVER_URL).host
  : null;

/**
 * Strips our own origin (or localhost) from media URLs so Next.js Image reads
 * them locally instead of fetching them back as remote images.
 */
export function toRelativeUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'localhost' || parsed.host === SERVER_HOST) {
      return parsed.pathname + parsed.search;
    }
  } catch {
    // already a relative path
  }
  return url;
}

export type ProductVariant = {
  name: string;
  sku: string;
  price: number;
  isDefault?: boolean;
  id?: string;
};

export type ProductImage = {
  image: string | { url: string; alt?: string };
  alt?: string;
  id?: string;
};

/**
 * Get the display price for a product
 * Returns the base price, or the default variant price, or the lowest variant price
 */
export function getProductPrice(product: Product): number {
  if (!product.hasVariants) {
    return product.price ?? 0;
  }

  if (!product.variants || product.variants.length === 0) {
    return product.price ?? 0;
  }

  // Find default variant
  const defaultVariant = product.variants.find(
    (v): v is ProductVariant =>
      typeof v === 'object' && 'isDefault' in v && v.isDefault === true
  );
  if (defaultVariant) {
    return defaultVariant.price;
  }

  // Return lowest price
  const prices = product.variants
    .map((v) => (typeof v === 'object' && 'price' in v ? v.price : null))
    .filter((price): price is number => typeof price === 'number');
  return Math.min(...prices);
}

/**
 * Get the display price range for products with variants
 * Returns null if no variants or only one price
 */
export function getProductPriceRange(product: Product): {
  min: number;
  max: number;
} | null {
  if (
    !product.hasVariants ||
    !product.variants ||
    product.variants.length === 0
  ) {
    return null;
  }

  const prices = product.variants
    .map((v) => (typeof v === 'object' && 'price' in v ? v.price : null))
    .filter((price): price is number => typeof price === 'number');

  if (prices.length === 0) return null;

  const min = Math.min(...prices);
  const max = Math.max(...prices);

  if (min === max) return null;

  return { min, max };
}

/**
 * Format price for display
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
}

/**
 * Get the default variant or the first variant
 */
export function getDefaultVariant(product: Product): ProductVariant | null {
  if (
    !product.hasVariants ||
    !product.variants ||
    product.variants.length === 0
  ) {
    return null;
  }

  const defaultVariant = product.variants.find(
    (v): v is ProductVariant =>
      typeof v === 'object' && 'isDefault' in v && v.isDefault === true
  );
  return (defaultVariant || product.variants[0]) as ProductVariant;
}

/**
 * Get variant by ID
 */
export function getVariantById(
  product: Product,
  variantId: string
): ProductVariant | null {
  if (!product.hasVariants || !product.variants) {
    return null;
  }

  return (
    (product.variants.find(
      (v): v is ProductVariant =>
        typeof v === 'object' && 'id' in v && v.id === variantId
    ) as ProductVariant) || null
  );
}

/**
 * Get the main product image
 * Returns the first image in the images array
 */
export function getMainImage(product: Product): string | null {
  if (!product.images || product.images.length === 0) {
    return null;
  }

  const firstImage = product.images[0];
  if (!firstImage?.image) return null;

  if (typeof firstImage.image === 'string') {
    return firstImage.image;
  }

  return typeof firstImage.image === 'object' && 'url' in firstImage.image
    ? firstImage.image.url || null
    : null;
}

/**
 * Get all product image URLs
 */
export function getProductImages(product: Product): Array<{
  url: string;
  alt: string;
}> {
  if (!product.images || product.images.length === 0) {
    return [];
  }

  return product.images
    .map((img) => {
      if (!img || typeof img !== 'object') return null;

      let url: string | null = null;
      let alt: string =
        ('alt' in img && typeof img.alt === 'string' ? img.alt : null) ||
        product.name;

      if ('image' in img) {
        if (typeof img.image === 'string') {
          url = img.image;
        } else if (
          img.image &&
          typeof img.image === 'object' &&
          'url' in img.image
        ) {
          url = img.image.url as string;
          if ('alt' in img.image && typeof img.image.alt === 'string') {
            alt = img.image.alt;
          }
        }
      }

      return url ? { url, alt } : null;
    })
    .filter((item): item is { url: string; alt: string } => item !== null);
}

/**
 * Generate structured data (JSON-LD) for product
 * Good for SEO
 */
export function generateProductJsonLd(product: Product) {
  const price = getProductPrice(product);
  const priceRange = getProductPriceRange(product);
  const images = getProductImages(product);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: images.map((img) => img.url),
    sku:
      product.hasVariants && product.variants?.[0]
        ? typeof product.variants[0] === 'object' &&
          'sku' in product.variants[0]
          ? (product.variants[0] as ProductVariant).sku
          : product.slug
        : product.slug,
    offers: {
      '@type': 'Offer',
      price: priceRange ? priceRange.min : price,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      ...(priceRange && {
        priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0],
      }),
    },
  };
}
