'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { orderLink } from '@/lib/contact';
import { gsap, useGSAP } from '@/lib/gsap';
import { ProductImageGallery } from '@/components/Products/ProductImageGallery';
import type { Product, Category } from '@/payload-types';

const formatPrice = (amount: number) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);

type ProductDetailContentProps = {
  product: Product;
  productCategory: Category | null;
  descriptionHtml: string;
};

export function ProductDetailContent({
  product,
  productCategory,
  descriptionHtml,
}: ProductDetailContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const breadcrumbRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const galleryOverlayRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  const hasVariants =
    product.hasVariants && (product.variants?.length ?? 0) > 0;

  useGSAP(
    () => {
      const breadcrumb = breadcrumbRef.current;
      const gallery = galleryRef.current;
      const details = detailsRef.current;

      if (!breadcrumb || !gallery || !details) return;

      const detailChildren = details.querySelectorAll('.animate-detail');

      const galleryOverlay = galleryOverlayRef.current;

      gsap.set(breadcrumb, { y: 12 });
      gsap.set(detailChildren, { y: 20 });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.to(breadcrumb, { opacity: 1, y: 0, duration: 0.5 }, 0)
        .to(
          galleryOverlay,
          { opacity: 0, duration: 0.8, ease: 'power2.out' },
          0.15
        )
        .to(
          detailChildren,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
          },
          0.35
        );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <nav
        ref={breadcrumbRef}
        aria-label="Fil d'Ariane"
        className="flex items-center gap-2.5 text-[10px] tracking-[0.12em] uppercase mb-10 opacity-0"
      >
        <Link
          href="/"
          className="text-zinc-400 hover:text-zinc-700 transition-colors duration-200"
        >
          Accueil
        </Link>
        <span className="text-zinc-300">/</span>
        <Link
          href="/produits"
          className="text-zinc-400 hover:text-zinc-700 transition-colors duration-200"
        >
          Nos produits
        </Link>
        {productCategory && (
          <>
            <span className="text-zinc-300">/</span>
            <Link
              href={`/produits/${(productCategory as Category).slug}`}
              className="text-zinc-400 hover:text-zinc-700 transition-colors duration-200"
            >
              {(productCategory as Category).name}
            </Link>
          </>
        )}
        <span className="text-zinc-300">/</span>
        <span className="text-zinc-700 truncate max-w-[180px]">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-16 xl:gap-20 items-start">
        <div ref={galleryRef} className="lg:sticky lg:top-[100px] relative">
          {/* LCP overlay — gallery always visible to browser; overlay fades out via GSAP */}
          <div
            ref={galleryOverlayRef}
            className="absolute inset-0 bg-zinc-50 z-10 pointer-events-none"
          />
          <ProductImageGallery product={product} />
        </div>

        <div ref={detailsRef} className="flex flex-col lg:pt-4">
          {productCategory && (
            <p className="animate-detail opacity-0 text-[10px] tracking-[0.2em] uppercase text-zinc-500 mb-5">
              {(productCategory as Category).name}
            </p>
          )}

          <h1 className="animate-detail opacity-0 font-serif text-4xl md:text-5xl lg:text-[3.25rem] text-zinc-900 tracking-tight leading-[1.05] mb-6">
            {product.name}
          </h1>

          <div className="animate-detail opacity-0 h-px w-10 bg-zinc-300 mb-7" />

          <div className="animate-detail opacity-0 mb-7">
            {hasVariants ? (
              <div>
                <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-500 mb-1">
                  À partir de
                </p>
                <p className="font-serif text-2xl text-zinc-900">
                  {formatPrice(product.price ?? 0)}
                </p>
              </div>
            ) : (
              <p className="font-serif text-2xl text-zinc-900">
                {formatPrice(product.price ?? 0)}
              </p>
            )}
          </div>

          <div
            className="animate-detail opacity-0 text-sm text-zinc-600 leading-relaxed mb-8 [&>p]:mb-3 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-3 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-3 [&_li]:mb-1 [&_strong]:font-semibold [&_strong]:text-zinc-700 [&_em]:italic"
            dangerouslySetInnerHTML={{ __html: descriptionHtml }}
          />

          {hasVariants && product.variants && (
            <div className="animate-detail opacity-0 mb-8">
              <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-500 mb-3">
                Déclinaisons
              </p>
              <div className="divide-y divide-zinc-100 border-t border-b border-zinc-100">
                {product.variants.map((variant, i) => (
                  <div
                    key={variant.id ?? i}
                    className="flex items-center justify-between py-3.5"
                  >
                    <span className="text-sm text-zinc-700">
                      {variant.name}
                    </span>
                    <span className="text-sm text-zinc-500 tabular-nums">
                      {formatPrice(variant.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="animate-detail opacity-0 h-px bg-zinc-100 mb-8" />

          <div className="animate-detail opacity-0 flex items-start gap-4 p-5 bg-white border border-zinc-100">
            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <div>
              <p className="text-sm font-medium text-zinc-800 mb-1">
                Disponible en boutique
              </p>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Retrouvez ce produit dans notre boutique. N&apos;hésitez pas à
                nous contacter pour toute question.
              </p>
            </div>
          </div>

          <div className="animate-detail opacity-0 pt-2">
            <Link
              href={orderLink(product.name)}
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-zinc-900 text-white text-[11px] tracking-[0.18em] uppercase font-semibold hover:bg-zinc-800 transition-colors duration-300 w-full justify-center sm:w-auto"
            >
              Commander ce produit
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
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
        </div>
      </div>
    </div>
  );
}
