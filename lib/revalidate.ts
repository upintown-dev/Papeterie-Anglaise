import { revalidateTag } from 'next/cache';

/** Invalidates all cached product queries immediately. */
export function revalidateProducts(): void {
  try {
    revalidateTag('products');
  } catch {
    // No-op outside of Next.js request context (e.g. seed scripts)
  }
}

/**
 * Invalidates cached category queries and product queries.
 * Products are included because they embed category data.
 */
export function revalidateCategories(): void {
  try {
    revalidateTag('categories');
    revalidateTag('products');
  } catch {
    // No-op outside of Next.js request context (e.g. seed scripts)
  }
}
