/**
 * Fetch products from Payload CMS.
 * Uses the Local API for fast server-side access with Next.js caching.
 */

import { unstable_cache } from 'next/cache';
import { getPayload } from 'payload';
import config from '@/payload.config';
import type { Product } from '@/payload-types';
import type { Where } from 'payload';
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
  search?: string | null;
  page?: number;
  limit?: number;
};

/** Fetches a paginated list of products. Use in Server Components and Route Handlers. */
export function getProducts(
  opts: GetProductsOptions = {}
): Promise<ProductsPage> {
  const {
    categoryId = null,
    search = null,
    page = 1,
    limit = PRODUCTS_PER_PAGE,
  } = opts;

  const hasCategory = Boolean(categoryId && !Number.isNaN(Number(categoryId)));
  const hasSearch = Boolean(search?.trim());

  const publishedFilter: Where = { _status: { equals: 'published' } };

  const contentFilter: Where | undefined =
    hasCategory && hasSearch
      ? {
          and: [
            { category: { equals: Number(categoryId) } },
            { name: { like: search } },
          ],
        }
      : hasCategory
        ? { category: { equals: Number(categoryId) } }
        : hasSearch
          ? { name: { like: search } }
          : undefined;

  const where: Where = contentFilter
    ? { and: [publishedFilter, contentFilter] }
    : publishedFilter;

  return unstable_cache(
    async () => {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'products',
        depth: 1,
        limit,
        page,
        sort: '-createdAt',
        where,
      });
      return {
        docs: result.docs as Product[],
        hasNextPage: result.hasNextPage,
        totalDocs: result.totalDocs,
        totalPages: result.totalPages ?? 1,
        page: result.page ?? page,
      };
    },
    // Cache key includes all query params to avoid cross-contamination
    [
      'products',
      String(categoryId),
      String(search),
      String(page),
      String(limit),
    ],
    { revalidate: 300, tags: ['products'] }
  )();
}

/**
 * Fetches up to 3 featured products for the homepage hero.
 * Falls back to the 3 most recent published products if none are marked featured.
 */
export function getFeaturedProducts(): Promise<Product[]> {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config });

      const featured = await payload.find({
        collection: 'products',
        depth: 1,
        limit: 3,
        sort: '-createdAt',
        where: {
          and: [
            { _status: { equals: 'published' } },
            { featured: { equals: true } },
          ],
        },
      });

      if (featured.docs.length > 0) return featured.docs as Product[];

      const latest = await payload.find({
        collection: 'products',
        depth: 1,
        limit: 3,
        sort: '-createdAt',
        where: { _status: { equals: 'published' } },
      });

      return latest.docs as Product[];
    },
    ['featured-products'],
    { revalidate: 300, tags: ['products'] }
  )();
}

/** Fetches a single product by slug. Use in Server Components. */
export function getProductBySlug(slug: string): Promise<Product | null> {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'products',
        depth: 2,
        limit: 1,
        where: {
          and: [
            { slug: { equals: slug } },
            { _status: { equals: 'published' } },
          ],
        },
      });
      return (result.docs[0] as Product) ?? null;
    },
    // Slug is part of the key so each product gets its own cache entry
    [`product-by-slug-${slug}`],
    { revalidate: 300, tags: ['products'] }
  )();
}

/** Fetches all product slugs for generateStaticParams. */
export const getAllProductSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: 'products',
      depth: 0,
      limit: 1000,
      pagination: false,
      where: { _status: { equals: 'published' } },
    });
    return (result.docs as Product[]).flatMap((p) => p.slug ?? []);
  },
  ['product-slugs'],
  { revalidate: 3600, tags: ['products'] }
);

/** Fetches all products with slug + updatedAt for sitemap generation. */
export const getAllProductsForSitemap = unstable_cache(
  async (): Promise<{ slug: string; updatedAt: string }[]> => {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: 'products',
      depth: 0,
      limit: 1000,
      pagination: false,
      where: { _status: { equals: 'published' } },
    });
    return (result.docs as Product[]).map((p) => ({
      slug: p.slug ?? '',
      updatedAt: p.updatedAt,
    }));
  },
  ['product-slugs-sitemap'],
  { revalidate: 3600, tags: ['products'] }
);
