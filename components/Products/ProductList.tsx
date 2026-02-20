'use client';

import { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import type { Product } from '@/payload-types';
import type { NavCategory } from '@/lib/categories';
import { ProductCard } from './ProductCard';
import { CategoryFilter } from './CategoryFilter';
import { ProductSkeleton } from './ProductSkeleton';
import { ProductsEmptyState } from './ProductsEmptyState';

const ITEMS_PER_PAGE = 12;

type ProductListProps = {
  categories?: NavCategory[];
  products?: Product[];
  activeCategoryId?: string | null;
};

export default function ProductList({
  categories = [],
  products = [],
  activeCategoryId: initialCategoryId = null,
}: ProductListProps) {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <ProductListContent
        key={initialCategoryId ?? 'all'}
        categories={categories}
        products={products}
        activeCategoryId={initialCategoryId}
      />
    </Suspense>
  );
}

function ProductListContent({
  categories,
  products,
  activeCategoryId,
}: {
  categories: NavCategory[];
  products: Product[];
  activeCategoryId: string | null;
}) {
  const router = useRouter();
  const initialProducts = products.slice(0, ITEMS_PER_PAGE);
  const [displayedProducts, setDisplayedProducts] =
    useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(
    () => products.length > ITEMS_PER_PAGE
  );
  const observerRef = useRef<HTMLDivElement>(null);
  const currentPageRef = useRef(1);

  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;
    setLoading(true);
    setTimeout(() => {
      const nextPage = currentPageRef.current + 1;
      const startIndex = (nextPage - 1) * ITEMS_PER_PAGE;
      const endIndex = startIndex + ITEMS_PER_PAGE;
      const newProducts = products.slice(startIndex, endIndex);

      if (newProducts.length > 0) {
        setDisplayedProducts((prev) => [...prev, ...newProducts]);
        currentPageRef.current = nextPage;
        setHasMore(products.length > endIndex);
      } else {
        setHasMore(false);
      }
      setLoading(false);
    }, 400);
  }, [products, hasMore, loading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );
    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [loadMore, hasMore, loading]);

  const handleCategoryChange = (id: string | null) => {
    if (id) {
      router.push(`/produits?category=${id}`, { scroll: false });
    } else {
      router.push('/produits', { scroll: false });
    }
  };

  const activeCategoryName =
    activeCategoryId && categories.find((c) => c.id === activeCategoryId)?.name;

  return (
    <div className="flex flex-col min-h-screen">
      <div className="sticky top-[80px] z-40 bg-zinc-50/80 backdrop-blur-md border-b border-zinc-200/50 mb-12">
        <CategoryFilter
          categories={categories}
          activeCategoryId={activeCategoryId}
          onSelectCategory={handleCategoryChange}
        />
      </div>

      <div className="w-full">
        {loading && displayedProducts.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : displayedProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <ProductsEmptyState
            hasCategoryFilter={Boolean(activeCategoryId)}
            categoryName={activeCategoryName ?? undefined}
          />
        )}

        <div
          ref={observerRef}
          className="w-full flex justify-center items-center py-12 mt-8 min-h-[100px]"
        >
          {loading && displayedProducts.length > 0 && (
            <div className="flex items-center gap-2 text-zinc-400 text-sm animate-pulse">
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" />
            </div>
          )}
          {!hasMore && displayedProducts.length > 0 && (
            <p className="text-xs text-zinc-300 uppercase tracking-widest">
              Fin de la collection
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
