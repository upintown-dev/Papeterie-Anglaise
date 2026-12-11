import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandsSection } from '@/components/home/BrandsSection';
import { GradientOverlay } from '@/components/ui/GradientOverlay';
import { ServicesPreviewSection } from '@/components/home/ServicesPreviewSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { CtaSection } from '@/components/home/CtaSection';
import { getFeaturedProducts } from '@/lib/products';
import { getProductMedia, toRelativeUrl } from '@/lib/product-utils';
import { getAvis, getBoutique } from '@/lib/boutique';

export const metadata: Metadata = {
  title: {
    absolute: 'Papeterie Anglaise | Papeterie Fine à Bruxelles',
  },
  description:
    'Boutique de papeterie fine à Woluwe-Saint-Lambert, Bruxelles. Faire-part, cartes de visite, typographie et taille douce artisanaux depuis 1872.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Papeterie Anglaise | Papeterie Fine à Bruxelles',
    description:
      'Votre boutique de papeterie fine à Woluwe-Saint-Lambert, Bruxelles. Impressions artisanales sur mesure depuis plus de 150 ans.',
    url: '/',
    type: 'website',
  },
  twitter: {
    title: 'Papeterie Anglaise | Papeterie Fine à Bruxelles',
    description:
      'Papeterie fine et impressions artisanales à Woluwe-Saint-Lambert, Bruxelles. Faire-part, cartes de visite, typographie, taille douce.',
  },
};

export default async function Home() {
  const [rawProducts, avis, boutique] = await Promise.all([
    getFeaturedProducts().catch(() => []),
    getAvis().catch(() => []),
    getBoutique(),
  ]);

  const heroProducts = rawProducts.map((p) => {
    const [media] = getProductMedia(p);
    const imageUrl = toRelativeUrl(media?.sizes?.card?.url ?? media?.url);
    return { slug: p.slug ?? '', name: p.name, imageUrl };
  });

  return (
    <main className="relative min-h-screen bg-zinc-50 py-6 overflow-hidden">
      <GradientOverlay
        position="right"
        className="h-[calc(110vh)] min-h-[450px] md:min-h-[700px]"
      />
      <HeroSection products={heroProducts} />
      <BrandsSection />
      <ServicesPreviewSection />
      <TestimonialsSection
        avis={avis}
        googleNote={boutique.googleNote}
        googleAvis={boutique.googleAvis}
      />
      <CtaSection />
    </main>
  );
}
