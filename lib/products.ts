/**
 * Fetch products from Payload CMS.
 * Uses the Local API for fast server-side access with Next.js caching.
 */

import { unstable_cache } from 'next/cache';
import { getPayload } from 'payload';
import config from '@/payload.config';
import type { Product } from '@/payload-types';
import { PRODUCTS_PER_PAGE } from './constants';

export { PRODUCTS_PER_PAGE } from './constants';

export type ProductsPage = {
  docs: Product[];
  hasNextPage: boolean;
  totalDocs: number;
  totalPages: number;
  page: number;
};

type GetProductsOptions = {
  categoryId?: string | null;
  page?: number;
  limit?: number;
};

/** Fetches a paginated list of products. Use in Server Components and Route Handlers. */
export const getProducts = unstable_cache(
  async ({
    categoryId = null,
    page = 1,
    limit = PRODUCTS_PER_PAGE,
  }: GetProductsOptions = {}): Promise<ProductsPage> => {
    try {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'products',
        depth: 1,
        limit,
        page,
        sort: '-createdAt',
        where:
          categoryId && !Number.isNaN(Number(categoryId))
            ? { category: { equals: Number(categoryId) } }
            : undefined,
      });
      return {
        docs: result.docs as Product[],
        hasNextPage: result.hasNextPage,
        totalDocs: result.totalDocs,
        totalPages: result.totalPages ?? 1,
        page: result.page ?? page,
      };
    } catch (error) {
      console.error('[getProducts]', error);
      return {
        docs: [],
        hasNextPage: false,
        totalDocs: 0,
        totalPages: 0,
        page: 1,
      };
    }
  },
  ['products'],
  { revalidate: 300, tags: ['products'] }
);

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

/** Fetches all product slugs for generateStaticParams. */
export const getAllProductSlugs = unstable_cache(
  async (): Promise<string[]> => {
    try {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'products',
        depth: 0,
        limit: 1000,
        pagination: false,
      });
      return (result.docs as Product[]).map((p) => p.slug);
    } catch (error) {
      console.error('[getAllProductSlugs]', error);
      return [];
    }
  },
  ['product-slugs'],
  { revalidate: 3600, tags: ['products'] }
);
