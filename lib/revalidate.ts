import { revalidateTag } from 'next/cache';

/** Invalidates all cached product queries immediately. */
export function revalidateProducts(): void {
  revalidateTag('products');
}

/**
 * Invalidates cached category queries and product queries.
 * Products are included because they embed category data.
 */
export function revalidateCategories(): void {
  revalidateTag('categories');
  revalidateTag('products');
}
