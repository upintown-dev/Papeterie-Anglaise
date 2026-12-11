import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { getBoutique } from '@/lib/boutique';
import { grouperHoraires } from '@/lib/horaires';

export const metadata: Metadata = {
  title: 'Contact & Horaires — Woluwe-Saint-Lambert, Bruxelles',
  description:
    "Contactez Papeterie Anglaise à Woluwe-Saint-Lambert, Bruxelles. Adresse, horaires d'ouverture et formulaire de contact pour toute question ou demande de service.",
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact — Papeterie Anglaise',
    description:
      'Contactez-nous ou rendez-nous visite à Woluwe-Saint-Lambert, Bruxelles. Adresse, horaires et formulaire de contact.',
    url: '/contact',
    type: 'website',
  },
  twitter: {
    title: 'Contact — Papeterie Anglaise',
    description:
      'Contactez Papeterie Anglaise à Woluwe-Saint-Lambert, Bruxelles. Adresse, horaires et formulaire de contact.',
  },
};

export default async function ContactPage() {
  const { horaires, telephone } = await getBoutique();

  return (
    <main className="min-h-[90vh] bg-zinc-50">
      {/* Main content */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-10 pt-12 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px] gap-16 xl:gap-24 items-start">
          <ContactForm />
          <ContactInfo
            hours={grouperHoraires(horaires)}
            telephone={telephone}
          />
        </div>
      </section>
    </main>
  );
}
