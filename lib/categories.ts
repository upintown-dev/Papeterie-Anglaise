/**
 * Fetch categories from Payload CMS for navbar and filters.
 * Uses the Local API for fast server-side access.
 */

import { unstable_cache } from 'next/cache';
import { getPayload } from 'payload';
import config from '@/payload.config';
import type { Category } from '@/payload-types';
import { toRelativeUrl } from '@/lib/product-utils';

/** Normalized category shape for navbar and filters (id as string for URLs) */
export type NavCategory = {
  id: string;
  name: string;
  slug: string;
  image?: string | null;
};

function getImageUrl(image: Category['image']): string | null {
  if (!image) return null;
  if (typeof image === 'number') return null;
  const url =
    image?.url ?? image?.sizes?.card?.url ?? image?.sizes?.thumbnail?.url;
  return toRelativeUrl(typeof url === 'string' && url ? url : null);
}

/** Ids of the categories that contain at least one published product. */
async function getUsedCategoryIds(): Promise<number[]> {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: 'products',
    depth: 0,
    pagination: false,
    select: { category: true },
    where: { _status: { equals: 'published' } },
  });
  return [
    ...new Set(
      docs
        .map(({ category }) =>
          typeof category === 'object' ? category?.id : category
        )
        .filter((id): id is number => typeof id === 'number')
    ),
  ];
}

/** Converts a Payload Category to NavCategory */
function toNavCategory(cat: Category): NavCategory {
  return {
    id: String(cat.id),
    name: cat.name,
    slug: cat.slug ?? '',
    image: getImageUrl(cat.image),
  };
}

/** Fetches all category slugs for generateStaticParams. */
export const getAllCategorySlugs = unstable_cache(
  async (): Promise<string[]> => {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: 'categories',
      depth: 0,
      limit: 1000,
      pagination: false,
    });
    return (result.docs as Category[]).flatMap((c) => c.slug ?? []);
  },
  ['category-slugs'],
  { revalidate: 3600, tags: ['categories'] }
);

/** Fetches all categories with slug + updatedAt for sitemap generation. */
export const getAllCategoriesForSitemap = unstable_cache(
  async (): Promise<{ slug: string; updatedAt: string }[]> => {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: 'categories',
      depth: 0,
      pagination: false,
      where: { id: { in: await getUsedCategoryIds() } },
    });
    return (result.docs as Category[]).map((c) => ({
      slug: c.slug ?? '',
      updatedAt: c.updatedAt,
    }));
  },
  ['category-slugs-sitemap'],
  { revalidate: 3600, tags: ['categories'] }
);

/** Fetches a single category by slug. Use in Server Components. */
export function getCategoryBySlug(slug: string): Promise<NavCategory | null> {
  return unstable_cache(
    async () => {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'categories',
        depth: 1,
        limit: 1,
        where: { slug: { equals: slug } },
      });
      const cat = result.docs[0] as Category | undefined;
      return cat ? toNavCategory(cat) : null;
    },
    [`category-by-slug-${slug}`],
    { revalidate: 3600, tags: ['categories'] }
  )();
}

/** Fetches all categories from Payload for nav/filters. Use in Server Components. */
export const getCategories = unstable_cache(
  async (): Promise<NavCategory[]> => {
    try {
      const payload = await getPayload({ config });
      // An empty category would lead visitors to an empty page
      const ids = await getUsedCategoryIds();
      const result = await payload.find({
        collection: 'categories',
        depth: 1,
        sort: '_order',
        pagination: false,
        where: { id: { in: ids } },
      });
      return (result.docs as Category[]).map(toNavCategory);
    } catch (err) {
      console.error('[getCategories] failed to fetch categories:', err);
      return [];
    }
  },
  ['categories'],
  { revalidate: 3600, tags: ['categories'] }
);
