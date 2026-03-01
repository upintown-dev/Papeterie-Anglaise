import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  getProductBySlug,
  getAllProductSlugs,
  getProducts,
} from '@/lib/products';
import {
  getCategoryBySlug,
  getAllCategorySlugs,
  getCategories,
} from '@/lib/categories';
import { ProductImageGallery } from '@/components/Products/ProductImageGallery';
import ProductList from '@/components/Products/ProductList';
import ProductsHeader from '@/components/Products/ProductsHeader';
import type { Media, Category } from '@/payload-types';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://papeterieanglaise.be';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const [productSlugs, categorySlugs] = await Promise.all([
    getAllProductSlugs(),
    getAllCategorySlugs(),
  ]);
  const allSlugs = [...new Set([...categorySlugs, ...productSlugs])];
  return allSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  // Category takes priority in the resolution order
  const category = await getCategoryBySlug(slug);
  if (category) {
    const name = category.name;
    return {
      title: name,
      description: `Découvrez notre sélection de ${name.toLowerCase()} disponibles en boutique à Woluwe-Saint-Lambert, Bruxelles. Papeterie fine et accessoires de qualité.`,
      openGraph: {
        title: `${name} — Papeterie Anglaise`,
        description: `Notre sélection de ${name.toLowerCase()} en boutique à Woluwe-Saint-Lambert, Bruxelles.`,
        url: `/produits/${slug}`,
        type: 'website',
      },
      twitter: {
        title: `${name} — Papeterie Anglaise`,
        description: `Notre sélection de ${name.toLowerCase()} en boutique à Woluwe-Saint-Lambert, Bruxelles.`,
      },
    };
  }

  const product = await getProductBySlug(slug);
  if (!product) return {};

  const firstImageEntry = product.images?.[0];
  const firstImage =
    firstImageEntry && typeof firstImageEntry.image !== 'number'
      ? firstImageEntry.image
      : null;

  const title = product.name;
  const description =
    product.description.length > 155
      ? product.description.slice(0, 152) + '…'
      : product.description;

  const ogImages = firstImage?.url
    ? [
        {
          url: firstImage.url,
          width: firstImage.width ?? undefined,
          height: firstImage.height ?? undefined,
          alt: firstImageEntry?.alt ?? product.name,
        },
      ]
    : undefined;

  return {
    title,
    description,
    openGraph: {
      title: `${product.name} — Papeterie Anglaise`,
      description,
      url: `/produits/${slug}`,
      type: 'website',
      ...(ogImages && { images: ogImages }),
    },
    twitter: {
      card: firstImage ? 'summary_large_image' : 'summary',
      title: `${product.name} — Papeterie Anglaise`,
      description,
      ...(firstImage?.url && { images: [firstImage.url] }),
    },
  };
}

export default async function ProductOrCategoryPage({ params }: Props) {
  const { slug } = await params;

  // ── Category page ──────────────────────────────────────────────────────────
  const category = await getCategoryBySlug(slug);

  if (category) {
    const [categories, { docs: initialProducts, hasNextPage }] =
      await Promise.all([
        getCategories(),
        getProducts({ categoryId: category.id }),
      ]);

    const itemListSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `${category.name} — Papeterie Anglaise`,
      url: `${SITE_URL}/produits/${slug}`,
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

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Nos produits',
          item: `${SITE_URL}/produits`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: category.name,
          item: `${SITE_URL}/produits/${slug}`,
        },
      ],
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <main className="min-h-screen bg-zinc-50 pb-20">
          <div className="container mx-auto max-w-[1920px]">
            <ProductsHeader categoryName={category.name} />
            <div className="px-4 md:px-8 lg:px-12">
              <ProductList
                categories={categories}
                initialProducts={initialProducts}
                initialHasNextPage={hasNextPage}
                activeCategoryId={category.id}
              />
            </div>
          </div>
        </main>
      </>
    );
  }

  // ── Product page ───────────────────────────────────────────────────────────
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const productCategory =
    typeof product.category !== 'number' ? product.category : null;
  const hasVariants =
    product.hasVariants && (product.variants?.length ?? 0) > 0;

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);

  const productImages = (product.images ?? [])
    .map((entry) => {
      const img = entry.image;
      return img && typeof img !== 'number' ? (img as Media).url : null;
    })
    .filter(Boolean) as string[];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    ...(productImages.length > 0 && { image: productImages }),
    brand: {
      '@type': 'Brand',
      name: 'Papeterie Anglaise',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: product.price,
      availability: 'https://schema.org/InStoreOnly',
      seller: {
        '@type': 'LocalBusiness',
        name: 'Papeterie Anglaise',
        '@id': `${SITE_URL}/#localbusiness`,
      },
    },
  };

  const breadcrumbItems: Array<{ name: string; url: string }> = [
    { name: 'Accueil', url: SITE_URL },
    { name: 'Nos produits', url: `${SITE_URL}/produits` },
  ];
  if (productCategory) {
    breadcrumbItems.push({
      name: (productCategory as Category).name,
      url: `${SITE_URL}/produits/${(productCategory as Category).slug}`,
    });
  }
  breadcrumbItems.push({
    name: product.name,
    url: `${SITE_URL}/produits/${slug}`,
  });

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="min-h-screen bg-zinc-50">
        <div className="container mx-auto max-w-[1400px] px-4 md:px-8 lg:px-12 pt-8 pb-24">
          {/* Breadcrumb */}
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-2.5 text-[10px] tracking-[0.12em] uppercase mb-10"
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
            {/* Left: Image gallery */}
            <div className="lg:sticky lg:top-[100px]">
              <ProductImageGallery product={product} />
            </div>

            {/* Right: Product details */}
            <div className="flex flex-col lg:pt-4">
              {productCategory && (
                <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-5">
                  {(productCategory as Category).name}
                </p>
              )}

              <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.25rem] text-zinc-900 tracking-tight leading-[1.05] mb-6">
                {product.name}
              </h1>

              <div className="h-px w-10 bg-zinc-300 mb-7" />

              {/* Price */}
              <div className="mb-7">
                {hasVariants ? (
                  <div>
                    <p className="text-[10px] tracking-[0.18em] uppercase text-zinc-400 mb-1">
                      À partir de
                    </p>
                    <p className="font-serif text-2xl text-zinc-900">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                ) : (
                  <p className="font-serif text-2xl text-zinc-900">
                    {formatPrice(product.price)}
                  </p>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-zinc-600 leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Variants */}
              {hasVariants && product.variants && (
                <div className="mb-8">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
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

              <div className="h-px bg-zinc-100 mb-8" />

              {/* Disponible en boutique */}
              <div className="flex items-start gap-4 p-5 bg-white border border-zinc-100">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-zinc-800 mb-1">
                    Disponible en boutique
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Retrouvez ce produit dans notre boutique. N&apos;hésitez pas
                    à nous contacter pour toute question.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
