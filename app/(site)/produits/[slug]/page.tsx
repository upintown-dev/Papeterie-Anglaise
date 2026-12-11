import { notFound } from 'next/navigation';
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
import { ProductDetailContent } from '@/components/Products/ProductDetailContent';
import { lexicalToPlainText, lexicalToHtml } from '@/lib/lexical-html';
import ProductList from '@/components/Products/ProductList';
import ProductsHeader from '@/components/Products/ProductsHeader';
import type { Media, Category } from '@/payload-types';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://papeterieanglaise.be';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const [productSlugs, categorySlugs] = await Promise.all([
      getAllProductSlugs(),
      getAllCategorySlugs(),
    ]);
    const allSlugs = [...new Set([...categorySlugs, ...productSlugs])];
    return allSlugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  // Category takes priority in the resolution order
  const category = await getCategoryBySlug(slug);
  if (category) {
    const name = category.name;
    return {
      title: { absolute: `${name} — Papeterie Fine à Bruxelles` },
      description: `Découvrez notre sélection de ${name.toLowerCase()} disponibles en boutique à Woluwe-Saint-Lambert, Bruxelles. Papeterie fine et accessoires de qualité.`,
      alternates: {
        canonical: `/produits/${slug}`,
      },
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
  if (!product) notFound();

  const firstImageEntry = product.images?.[0];
  const firstImage =
    firstImageEntry && typeof firstImageEntry.image !== 'number'
      ? firstImageEntry.image
      : null;

  const title = product.seoMetaTitle || product.name;

  const rawDescription =
    product.seoMetaDescription || lexicalToPlainText(product.description);
  const description =
    rawDescription.length > 155
      ? rawDescription.slice(0, 152) + '…'
      : rawDescription;

  const seoOgImage =
    product.seoOgImage && typeof product.seoOgImage !== 'number'
      ? product.seoOgImage
      : null;
  const ogImageSource = seoOgImage ?? firstImage;
  const ogImageAlt = seoOgImage
    ? (seoOgImage.alt ?? product.name)
    : (firstImageEntry?.alt ?? product.name);

  const ogImages = ogImageSource?.url
    ? [
        {
          url: ogImageSource.url,
          width: ogImageSource.width ?? undefined,
          height: ogImageSource.height ?? undefined,
          alt: ogImageAlt,
        },
      ]
    : undefined;

  return {
    title: { absolute: `${title} — Papeterie Anglaise, Bruxelles` },
    description,
    alternates: {
      canonical: `/produits/${slug}`,
    },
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

  const productImages = (product.images ?? [])
    .map((entry) => {
      const img = entry.image;
      return img && typeof img !== 'number' ? (img as Media).url : null;
    })
    .filter(Boolean) as string[];

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}/produits/${slug}#product`,
    url: `${SITE_URL}/produits/${slug}`,
    name: product.name,
    description: lexicalToPlainText(product.description),
    sku: slug,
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
          <ProductDetailContent
            product={product}
            productCategory={productCategory}
            descriptionHtml={lexicalToHtml(product.description)}
          />
        </div>
      </main>
    </>
  );
}
