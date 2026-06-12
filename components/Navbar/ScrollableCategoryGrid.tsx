'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { NavCategory } from '@/lib/categories';
import { NAV_CATEGORY_LIMIT } from '@/lib/constants';
import { toRelativeUrl } from '@/lib/product-utils';

export function ScrollableCategoryGrid({ items }: { items: NavCategory[] }) {
  const visible = items.slice(0, NAV_CATEGORY_LIMIT);
  const hasMore = items.length > NAV_CATEGORY_LIMIT;

  const [hoveredId, setHoveredId] = useState<string | null>(
    visible[0]?.id ?? null
  );

  if (visible.length === 0) return null;

  const activeId = hoveredId ?? visible[0].id;

  return (
    <div className="flex h-[360px]">
      {/* Left — typographic list */}
      <div className="flex flex-col justify-between py-8 px-10 flex-1 min-w-0">
        <div className="flex flex-col min-h-0">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-500 mb-5 shrink-0">
            Collections
          </p>

          <ul className="space-y-0.5">
            {visible.map((category) => {
              const isActive = activeId === category.id;
              return (
                <li key={category.id}>
                  <Link
                    href={`/produits/${category.slug}`}
                    onMouseEnter={() => setHoveredId(category.id)}
                    className="group flex items-center justify-between py-2.5 border-b border-zinc-100 last:border-0"
                  >
                    <span
                      className={`font-serif text-xl tracking-tight leading-none transition-colors duration-200 ${
                        isActive ? 'text-primary' : 'text-zinc-700'
                      }`}
                    >
                      {category.name}
                    </span>
                    <svg
                      className={`w-3.5 h-3.5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'opacity-100 translate-x-0 text-primary'
                          : 'opacity-0 -translate-x-1 text-zinc-400'
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M7 17L17 7M17 7H7M17 7v10"
                      />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <Link
          href="/produits"
          className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase text-zinc-500 hover:text-zinc-800 transition-colors duration-200 shrink-0 mt-4 group"
        >
          {hasMore ? 'Voir toutes les collections' : 'Voir tous les produits'}
          <svg
            className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform duration-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M7 17L17 7M17 7H7M17 7v10"
            />
          </svg>
        </Link>
      </div>

      {/* Right — preview image */}
      <div className="w-[45%] shrink-0 relative bg-zinc-100 overflow-hidden">
        {visible.map((category, i) => (
          <div
            key={category.id}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              activeId === category.id ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {toRelativeUrl(category.image) ? (
              <Image
                src={toRelativeUrl(category.image)!}
                alt={category.name}
                fill
                className="object-cover"
                sizes="27vw"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-[8rem] text-zinc-200 leading-none select-none">
                  &
                </span>
              </div>
            )}
          </div>
        ))}

        {/* Gradient + label */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/50 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-6 left-7 right-7">
          <p className="text-[9px] text-white/60 tracking-[0.2em] uppercase mb-1">
            Collection
          </p>
          <p className="text-white font-serif text-xl tracking-tight leading-tight">
            {visible.find((c) => c.id === activeId)?.name ?? visible[0].name}
          </p>
        </div>
      </div>
    </div>
  );
}
