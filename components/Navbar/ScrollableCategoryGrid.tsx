'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, useCallback, useMemo } from 'react';
import gsap from 'gsap';
import type { NavCategory } from '@/lib/categories';

const ITEMS_PER_PAGE = 4;

function computePageOffsets(total: number, size: number): number[] {
  if (total <= size) return [0];
  const offsets: number[] = [0];
  const lastOffset = total - size;
  let cur = 0;
  while (cur + size < lastOffset) {
    cur += size;
    offsets.push(cur);
  }
  if (offsets[offsets.length - 1] !== lastOffset) {
    offsets.push(lastOffset);
  }
  return offsets;
}

export function ScrollableCategoryGrid({ items }: { items: NavCategory[] }) {
  const [pageIdx, setPageIdx] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  const pageOffsets = useMemo(
    () => computePageOffsets(items.length, ITEMS_PER_PAGE),
    [items]
  );
  const totalPages = pageOffsets.length;
  const currentItems = items.slice(
    pageOffsets[pageIdx],
    pageOffsets[pageIdx] + ITEMS_PER_PAGE
  );

  const animateTo = useCallback(
    (newIdx: number, dir: 'prev' | 'next') => {
      if (newIdx < 0 || newIdx >= totalPages) return;
      const el = gridRef.current;
      if (!el) {
        setPageIdx(newIdx);
        return;
      }
      const outX = dir === 'next' ? -30 : 30;
      const inX = dir === 'next' ? 30 : -30;
      gsap.to(el, {
        x: outX,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
          setPageIdx(newIdx);
          gsap.fromTo(
            el,
            { x: inX, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }
          );
        },
      });
    },
    [totalPages]
  );

  const canGoPrev = pageIdx > 0;
  const canGoNext = pageIdx < totalPages - 1;

  return (
    <div className="p-12 select-none">
      <div className="flex items-center gap-5">
        <button
          onClick={() => animateTo(pageIdx - 1, 'prev')}
          aria-label="Catégories précédentes"
          className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 ${
            canGoPrev
              ? 'border-zinc-300 text-zinc-600 hover:border-zinc-800 hover:text-zinc-900 cursor-pointer'
              : 'border-zinc-100 text-zinc-200 cursor-default pointer-events-none'
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 2L4 7l5 5" />
          </svg>
        </button>

        <div ref={gridRef} className="flex-1 grid grid-cols-4 gap-4">
          {currentItems.map((category) => (
            <Link
              key={category.id}
              href={`/produits?category=${category.id}`}
              className="group cursor-pointer block"
            >
              <div className="aspect-square bg-zinc-100 rounded-2xl mb-3 overflow-hidden relative">
                {category.image && (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
              </div>
              <span className="text-sm font-semibold group-hover:text-primary transition-colors block text-center">
                {category.name}
              </span>
            </Link>
          ))}
        </div>

        <button
          onClick={() => animateTo(pageIdx + 1, 'next')}
          aria-label="Catégories suivantes"
          className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 ${
            canGoNext
              ? 'border-zinc-300 text-zinc-600 hover:border-zinc-800 hover:text-zinc-900 cursor-pointer'
              : 'border-zinc-100 text-zinc-200 cursor-default pointer-events-none'
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 2l5 5-5 5" />
          </svg>
        </button>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-1.5 mt-6">
          {pageOffsets.map((_, i) => (
            <button
              key={i}
              onClick={() => animateTo(i, i > pageIdx ? 'next' : 'prev')}
              aria-label={`Vue ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === pageIdx ? 'w-4 bg-zinc-800' : 'w-1.5 bg-zinc-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
