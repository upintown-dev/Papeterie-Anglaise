import type { Metadata } from 'next';
import { ServicesClient } from '@/components/services/ServicesClient';

export const metadata: Metadata = {
  title: 'Nos Services — Impressions Artisanales & Accompagnement Sur Mesure',
  description:
    "Découvrez les services d'impression artisanale de la Papeterie Anglaise à Bruxelles : typographie, taille douce, letterpress, thermorelief, gaufrage. Faire-part, cartes de visite et papeterie de cérémonie sur mesure.",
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
  return <ServicesClient />;
}
