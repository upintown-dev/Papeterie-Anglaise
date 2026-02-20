/**
 * Fetch products from Payload CMS for the products page.
 * Uses the Local API for fast server-side access.
 */

import { getPayload } from 'payload';
import config from '@/payload.config';
import type { Product } from '@/payload-types';

const MAX_PRODUCTS = 200;

/** Fetches products from Payload, optionally filtered by category. Use in Server Components. */
export async function getProducts(
  categoryId?: string | null
): Promise<Product[]> {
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
}
