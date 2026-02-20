'use client';

import type { NavCategory } from '@/lib/categories';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface CategoryFilterProps {
  categories: NavCategory[];
  activeCategoryId: string | null;
  onSelectCategory: (id: string | null) => void;
}

export function CategoryFilter({
  categories,
  activeCategoryId,
  onSelectCategory,
}: CategoryFilterProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animation d'entrée
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <div className="w-full overflow-x-auto py-6 no-scrollbar">
      <div
        ref={containerRef}
        className="flex items-center justify-start md:justify-center gap-10 px-6 min-w-max mx-auto"
      >
        <button
          onClick={() => onSelectCategory(null)}
          className={`text-sm tracking-widest transition-all duration-500 relative py-2 px-1 group
            ${activeCategoryId === null ? 'text-primary' : 'text-zinc-400 hover:text-primary'}
          `}
        >
          <span className="relative z-10 font-medium">TOUS</span>
          <span
            className={`absolute bottom-0 left-0 w-full h-px bg-primary transform origin-left transition-transform duration-500 ease-out ${activeCategoryId === null ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
          />
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className={`text-sm tracking-widest transition-all duration-500 relative py-2 px-1 uppercase group
              ${activeCategoryId === category.id ? 'text-primary' : 'text-zinc-400 hover:text-primary'}
            `}
          >
            <span className="relative z-10 font-medium">{category.name}</span>
            <span
              className={`absolute bottom-0 left-0 w-full h-px bg-primary transform origin-left transition-transform duration-500 ease-out ${activeCategoryId === category.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
