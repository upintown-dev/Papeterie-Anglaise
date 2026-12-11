import type { Payload } from 'payload';

export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Products and categories share the /produits/[slug] route, so a slug must be
 * unique across both. Adds -2, -3… instead of showing an error about a field
 * the shop owner never sees.
 */
export async function uniqueSlug(
  payload: Payload,
  name: string,
  self?: { collection: 'products' | 'categories'; id?: number | string }
): Promise<string> {
  const base = toSlug(name) || 'sans-nom';

  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    const taken = await Promise.all(
      (['products', 'categories'] as const).map(async (collection) => {
        const { docs } = await payload.find({
          collection,
          where: { slug: { equals: slug } },
          depth: 0,
          limit: 2,
          trash: true,
        });
        return docs.some(
          (doc) => !(self?.collection === collection && self.id === doc.id)
        );
      })
    );
    if (!taken.includes(true)) return slug;
  }
}
