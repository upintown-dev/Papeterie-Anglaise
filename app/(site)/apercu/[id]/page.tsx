import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { getPayload } from 'payload';
import config from '@/payload.config';
import { ProductDetailContent } from '@/components/Products/ProductDetailContent';
import { lexicalToHtml } from '@/lib/lexical-html';

export const metadata: Metadata = {
  title: 'Aperçu',
  robots: { index: false, follow: false },
};

/** Shows a product as it will look on the site, drafts included. Staff only. */
export default async function ApercuPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (!user || !/^\d+$/.test(id)) notFound();

  const product = await payload.findByID({
    collection: 'products',
    id: Number(id),
    draft: true,
    depth: 2,
    disableErrors: true,
  });
  if (!product) notFound();

  return (
    <main className="min-h-screen bg-zinc-50">
      <p className="bg-amber-100 text-amber-950 text-center text-sm px-6 py-3">
        {product._status === 'published'
          ? 'Aperçu — ce produit est publié.'
          : 'Aperçu — vous seul voyez cette page. Pour la rendre visible, cliquez sur « Publier sur le site » dans le dashboard.'}
      </p>
      <div className="container mx-auto max-w-[1400px] px-4 md:px-8 lg:px-12 pt-8 pb-24">
        <ProductDetailContent
          product={product}
          productCategory={
            typeof product.category === 'object' ? product.category : null
          }
          descriptionHtml={lexicalToHtml(product.description)}
        />
      </div>
    </main>
  );
}
