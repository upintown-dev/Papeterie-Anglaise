/**
 * Fetch products from Payload CMS for the products page.
 * Uses the Local API for fast server-side access.
 */

import { unstable_cache } from 'next/cache';
import { getPayload } from 'payload';
import config from '@/payload.config';
import type { Product } from '@/payload-types';

const MAX_PRODUCTS = 200;

/** Fetches a single product by slug. Use in Server Components. */
export const getProductBySlug = unstable_cache(
  async (slug: string): Promise<Product | null> => {
    try {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'products',
        depth: 2,
        limit: 1,
        where: { slug: { equals: slug } },
      });
      return (result.docs[0] as Product) ?? null;
    } catch (error) {
      console.error('[getProductBySlug]', error);
      return null;
    }
  },
  ['product-by-slug'],
  { revalidate: 300, tags: ['products'] }
);

/** Fetches products from Payload, optionally filtered by category. Use in Server Components. */
export const getProducts = unstable_cache(
  async (categoryId?: string | null): Promise<Product[]> => {
    try {
      const payload = await getPayload({ config });

      const result = await payload.find({
        collection: 'products',
        depth: 2,
        limit: MAX_PRODUCTS,
        sort: '-createdAt',
        pagination: false,
        where:
          categoryId && !Number.isNaN(Number(categoryId))
            ? { category: { equals: Number(categoryId) } }
            : undefined,
      });

      return (result.docs as Product[]) ?? [];
    } catch (error) {
      console.error('[getProducts]', error);
      return [];
    }
  },
  ['products'],
  { revalidate: 300, tags: ['products'] }
);
