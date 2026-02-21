import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Papeterie Anglaise | Papeterie Fine à Bruxelles',
  },
  description:
    "Papeterie Anglaise, votre boutique de papeterie fine à Woluwe-Saint-Lambert, Bruxelles. Carnets, stylos, agendas et fournitures de bureau haut de gamme.",
  openGraph: {
    title: 'Papeterie Anglaise | Papeterie Fine à Bruxelles',
    description:
      "Votre boutique de papeterie fine à Woluwe-Saint-Lambert, Bruxelles. Découvrez notre sélection exclusive de carnets, stylos et fournitures de bureau.",
    url: '/',
    type: 'website',
  },
  twitter: {
    title: 'Papeterie Anglaise | Papeterie Fine à Bruxelles',
    description:
      "Votre boutique de papeterie fine à Woluwe-Saint-Lambert, Bruxelles. Carnets, stylos et fournitures de bureau haut de gamme.",
  },
};

export default function Home() {
  return (
    <div className="flex h-screen items-center justify-center bg-zinc-50"></div>
  );
}
