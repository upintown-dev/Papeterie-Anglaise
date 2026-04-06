import { Metadata } from 'next';
import ProductList from '@/components/Products/ProductList';
import ProductsHeader from '@/components/Products/ProductsHeader';
import { getCategories } from '@/lib/categories';
import { getProducts } from '@/lib/products';
import type { Media } from '@/payload-types';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://papeterieanglaise.be';

export const metadata: Metadata = {
  title: 'Catalogue de Papeterie Fine — Bruxelles',
  description:
    'Explorez notre catalogue de papeterie fine : carnets, stylos, agendas et accessoires de bureau. Disponibles en boutique à Woluwe-Saint-Lambert, Bruxelles.',
  alternates: {
    canonical: '/produits',
  },
  openGraph: {
    title: 'Nos Produits — Papeterie Anglaise',
    description:
      'Explorez notre catalogue de papeterie fine : carnets, stylos, agendas et accessoires de bureau. En boutique à Woluwe-Saint-Lambert, Bruxelles.',
    url: '/produits',
    type: 'website',
  },
  twitter: {
    title: 'Nos Produits — Papeterie Anglaise',
    description:
      'Explorez notre catalogue de papeterie fine : carnets, stylos, agendas et accessoires de bureau.',
  },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const search = typeof q === 'string' ? q.trim() || null : null;

  const [categories, productsResult] = await Promise.all([
    getCategories(),
    getProducts({ search }).catch(() => ({
      docs: [],
      hasNextPage: false,
      totalDocs: 0,
      totalPages: 0,
      page: 1,
    })),
  ]);
  const { docs: initialProducts, hasNextPage } = productsResult;

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catalogue de papeterie fine — Papeterie Anglaise',
    description:
      'Carnets, stylos, agendas et accessoires de bureau disponibles en boutique à Woluwe-Saint-Lambert, Bruxelles.',
    url: `${SITE_URL}/produits`,
    numberOfItems: initialProducts.length,
    itemListElement: initialProducts.map((product, index) => {
      const firstImage = product.images?.[0]?.image;
      const imageUrl =
        firstImage && typeof firstImage !== 'number'
          ? ((firstImage as Media).sizes?.card?.url ??
            (firstImage as Media).url ??
            null)
          : null;
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: product.name,
        url: `${SITE_URL}/produits/${product.slug}`,
        ...(imageUrl && { image: imageUrl }),
        offers: {
          '@type': 'Offer',
          price: product.price,
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStoreOnly',
        },
      };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <main className="min-h-screen bg-zinc-50 pb-20">
        <div className="container mx-auto max-w-[1920px]">
          <ProductsHeader />
          <div className="px-4 md:px-8 lg:px-12">
            <ProductList
              categories={categories}
              initialProducts={initialProducts}
              initialHasNextPage={hasNextPage}
              activeCategoryId={null}
              initialSearch={search}
            />
          </div>
        </div>
      </main>
    </>
  );
}
