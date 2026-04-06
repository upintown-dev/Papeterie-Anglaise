'use client';

import { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Product } from '@/payload-types';
import type { NavCategory } from '@/lib/categories';
import { PRODUCTS_PER_PAGE } from '@/lib/constants';
import { ProductCard } from './ProductCard';
import { CategoryFilter } from './CategoryFilter';
import { ProductsEmptyState } from './ProductsEmptyState';
import { ProductSkeleton } from './ProductSkeleton';

type ProductListProps = {
  categories?: NavCategory[];
  initialProducts?: Product[];
  initialHasNextPage?: boolean;
  activeCategoryId?: string | null;
  initialSearch?: string | null;
};

export default function ProductList({
  categories = [],
  initialProducts = [],
  initialHasNextPage = false,
  activeCategoryId: initialCategoryId = null,
  initialSearch = null,
}: ProductListProps) {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 px-6">
          <ProductSkeleton />
          <ProductSkeleton />
          <ProductSkeleton />
          <ProductSkeleton />
          <ProductSkeleton />
          <ProductSkeleton />
          <ProductSkeleton />
          <ProductSkeleton />
        </div>
      }
    >
      <ProductListContent
        key={`${initialCategoryId ?? 'all'}-${initialSearch ?? ''}`}
        categories={categories}
        initialProducts={initialProducts}
        initialHasNextPage={initialHasNextPage}
        activeCategoryId={initialCategoryId}
      />
    </Suspense>
  );
}

function ProductListContent({
  categories,
  initialProducts,
  initialHasNextPage,
  activeCategoryId,
}: {
  categories: NavCategory[];
  initialProducts: Product[];
  initialHasNextPage: boolean;
  activeCategoryId: string | null;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [displayedProducts, setDisplayedProducts] =
    useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialHasNextPage);
  const [page, setPage] = useState(1);
  const observerRef = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const nextPage = page + 1;
      const params = new URLSearchParams({
        page: String(nextPage),
        limit: String(PRODUCTS_PER_PAGE),
      });
      if (activeCategoryId) params.set('category', activeCategoryId);
      const q = searchParams.get('q');
      if (q) params.set('q', q);

      const res = await fetch(`/api/store/products?${params}`);
      if (!res.ok) throw new Error(`${res.status}`);

      const data = await res.json();
      setDisplayedProducts((prev) => [...prev, ...data.docs]);
      setHasMore(data.hasNextPage);
      setPage(nextPage);
    } catch (err) {
      console.error('[loadMore]', err);
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, page, activeCategoryId, searchParams]);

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
      const cat = categories.find((c) => c.id === id);
      if (cat) router.push(`/produits/${cat.slug}`, { scroll: false });
    } else {
      router.push('/produits', { scroll: false });
    }
  };

  const activeCategoryName =
    activeCategoryId && categories.find((c) => c.id === activeCategoryId)?.name;

  return (
    <div className="flex flex-col">
      <div className="sticky top-[80px] z-40 bg-zinc-50/80 backdrop-blur-md border-b border-zinc-200/50 mb-12">
        <CategoryFilter
          categories={categories}
          activeCategoryId={activeCategoryId}
          onSelectCategory={handleCategoryChange}
        />
      </div>

      <div className="w-full">
        {displayedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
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

        {/* Sentinel + loading indicator */}
        <div
          ref={observerRef}
          className="w-full flex justify-center items-center py-12 mt-8"
        >
          {loading && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" />
            </div>
          )}
          {!hasMore && displayedProducts.length > 0 && (
            <p className="text-xs text-zinc-500 uppercase tracking-widest">
              Fin de la collection
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
