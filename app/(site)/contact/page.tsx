import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact & Localisation',
  description:
    "Contactez Papeterie Anglaise à Woluwe-Saint-Lambert, Bruxelles. Adresse, horaires d'ouverture et formulaire de contact pour toute question ou demande de service.",
  openGraph: {
    title: 'Contact — Papeterie Anglaise',
    description:
      "Contactez-nous ou rendez-nous visite à Woluwe-Saint-Lambert, Bruxelles. Adresse, horaires et formulaire de contact.",
    url: '/contact',
    type: 'website',
  },
  twitter: {
    title: 'Contact — Papeterie Anglaise',
    description:
      "Contactez Papeterie Anglaise à Woluwe-Saint-Lambert, Bruxelles. Adresse, horaires et formulaire de contact.",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-50 pb-20">
      <div className="container mx-auto max-w-[1920px]">
        <h1>Contact</h1>
        <p>
          Nous sommes à votre écoute pour toute question ou demande de service.
          Vous pouvez nous contacter par email, par téléphone ou par formulaire
          de contact.
        </p>
        <form>
          <input type="text" placeholder="Nom" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message" />
          <button type="submit">Envoyer</button>
        </form>
      </div>
    </main>
  );
}
