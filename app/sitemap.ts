import type { MetadataRoute } from 'next';
import { getAllProductsForSitemap } from '@/lib/products';
import { getAllCategoriesForSitemap } from '@/lib/categories';

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://papeterieanglaise.be';

// Dates de dernière modification des pages statiques
const STATIC_DATES = {
  home: new Date('2026-03-24'),
  produits: new Date('2026-03-24'),
  services: new Date('2026-03-24'),
  contact: new Date('2026-03-24'),
  legal: new Date('2026-03-01'),
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, categories] = await Promise.all([
    getAllProductsForSitemap().catch(() => []),
    getAllCategoriesForSitemap().catch(() => []),
  ]);

  const categorySlugSet = new Set(categories.map((c) => c.slug));

  const categoryEntries: MetadataRoute.Sitemap = categories.map(
    ({ slug, updatedAt }) => ({
      url: `${BASE_URL}/produits/${slug}`,
      lastModified: new Date(updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })
  );

  // Exclude product slugs that are already covered by a category page
  const productEntries: MetadataRoute.Sitemap = products
    .filter(({ slug }) => !categorySlugSet.has(slug))
    .map(({ slug, updatedAt }) => ({
      url: `${BASE_URL}/produits/${slug}`,
      lastModified: new Date(updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }));

  return [
    {
      url: BASE_URL,
      lastModified: STATIC_DATES.home,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/produits`,
      lastModified: STATIC_DATES.produits,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: STATIC_DATES.services,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: STATIC_DATES.contact,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/mentions-legales`,
      lastModified: STATIC_DATES.legal,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/politique-de-confidentialite`,
      lastModified: STATIC_DATES.legal,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    ...categoryEntries,
    ...productEntries,
  ];
}
