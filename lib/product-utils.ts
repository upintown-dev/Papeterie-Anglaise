import type { Media, Product } from '@/payload-types';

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

/** Populated photos of a product, the main one first. */
export function getProductMedia(product: Pick<Product, 'images'>): Media[] {
  return (product.images ?? []).filter(
    (image): image is Media => typeof image === 'object' && image !== null
  );
}
