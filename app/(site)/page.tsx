import type { Metadata } from 'next';
import { HeroSection } from '@/components/home/HeroSection';
import { BrandsSection } from '@/components/home/BrandsSection';
import { GradientOverlay } from '@/components/ui/GradientOverlay';
import { ServicesPreviewSection } from '@/components/home/ServicesPreviewSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { CtaSection } from '@/components/home/CtaSection';
import { getProducts } from '@/lib/products';
import type { Media } from '@/payload-types';

export const metadata: Metadata = {
  title: {
    absolute: 'Papeterie Anglaise | Papeterie Fine à Bruxelles',
  },
  description:
    'Papeterie Anglaise, votre boutique de papeterie fine à Woluwe-Saint-Lambert, Bruxelles. Impressions artisanales sur mesure : faire-part, cartes de visite, typographie, taille douce.',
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
  const { docs: rawProducts } = await getProducts({ limit: 3 });

  const heroProducts = rawProducts.map((p) => {
    const first = p.images?.[0];
    const media = first?.image;
    const imageUrl =
      !media || typeof media === 'number'
        ? null
        : ((media as Media).sizes?.card?.url ?? (media as Media).url ?? null);
    return { slug: p.slug, name: p.name, imageUrl };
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
      <TestimonialsSection />
      <CtaSection />
    </main>
  );
}
