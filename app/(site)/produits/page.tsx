import { Metadata } from 'next';
import ProductList from '@/components/Products/ProductList';
import ProductsHeader from '@/components/Products/ProductsHeader';
import { getCategories } from '@/lib/categories';
import { getProducts } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Nos Produits — Carnets, Stylos & Fournitures de Bureau',
  description:
    'Explorez notre catalogue de papeterie fine : carnets, stylos, agendas et accessoires de bureau. Disponibles en boutique à Woluwe-Saint-Lambert, Bruxelles.',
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

type ProductsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { category: categoryId } = await searchParams;

  const [categories, { docs: initialProducts, hasNextPage }] =
    await Promise.all([
      getCategories(),
      getProducts({ categoryId: categoryId ?? null }),
    ]);

  return (
    <main className="min-h-screen bg-zinc-50 pb-20">
      <div className="container mx-auto max-w-[1920px]">
        <ProductsHeader />
        <div className="px-4 md:px-8 lg:px-12">
          <ProductList
            categories={categories}
            initialProducts={initialProducts}
            initialHasNextPage={hasNextPage}
            activeCategoryId={categoryId ?? null}
          />
        </div>
      </div>
    </main>
  );
}
