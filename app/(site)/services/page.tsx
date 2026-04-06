import type { Metadata } from 'next';
import { ServicesHero } from '@/components/services/ServicesHero';
import { ServicesDomains } from '@/components/services/ServicesDomains';
import { ServicesTechniques } from '@/components/services/ServicesTechniques';
import { ServicesClosing } from '@/components/services/ServicesClosing';

export const metadata: Metadata = {
  title: 'Impressions Artisanales à Bruxelles',
  description:
    'Impressions artisanales à Bruxelles : typographie, taille douce, letterpress, gaufrage. Faire-part, cartes de visite et papeterie de cérémonie sur mesure.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Nos Services — Papeterie Anglaise',
    description:
      'Impressions artisanales haut de gamme et accompagnement personnalisé à Woluwe-Saint-Lambert. Faire-part, cartes de visite, typographie, taille douce et bien plus.',
    url: '/services',
    type: 'website',
  },
  twitter: {
    title: 'Nos Services — Papeterie Anglaise',
    description:
      'Impressions artisanales haut de gamme et accompagnement personnalisé à Bruxelles. Faire-part, cartes de visite, typographie, taille douce.',
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <ServicesHero />
      <ServicesDomains />
      <ServicesTechniques />
      <ServicesClosing />
    </div>
  );
}
