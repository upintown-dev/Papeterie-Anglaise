import { revalidateTag } from 'next/cache';

type Tag = 'products' | 'categories' | 'boutique' | 'avis';

/**
 * Expires cached content right away, so that the shop owner sees a change on
 * the site as soon as they save it.
 */
export function revalidate(...tags: Tag[]): void {
  try {
    for (const tag of tags) revalidateTag(tag, { expire: 0 });
  } catch {
    // No-op outside of Next.js request context (e.g. seed scripts)
  }
}

/** Products embed their category, and empty categories are hidden. */
export const revalidateCatalogue = () => revalidate('products', 'categories');
