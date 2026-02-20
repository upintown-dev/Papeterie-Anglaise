/**
 * Fetch categories from Payload CMS for navbar and filters.
 * Uses the Local API for fast server-side access.
 */

import { unstable_cache } from 'next/cache';
import { getPayload } from 'payload';
import config from '@/payload.config';
import type { Category } from '@/payload-types';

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
  return typeof url === 'string' && url ? url : null;
}

/** Converts a Payload Category to NavCategory */
function toNavCategory(cat: Category): NavCategory {
  return {
    id: String(cat.id),
    name: cat.name,
    slug: cat.slug,
    image: getImageUrl(cat.image),
  };
}

/** Fetches all categories from Payload for nav/filters. Use in Server Components. */
export const getCategories = unstable_cache(
  async (): Promise<NavCategory[]> => {
    try {
      const payload = await getPayload({ config });
      const result = await payload.find({
        collection: 'categories',
        depth: 1,
        limit: 100,
        sort: 'name',
        pagination: false,
      });
      return (result.docs as Category[]).map(toNavCategory);
    } catch (error) {
      console.error('[getCategories]', error);
      return [];
    }
  },
  ['categories'],
  { revalidate: 3600, tags: ['categories'] }
);
