import Link from 'next/link';
import { getCategories } from '@/lib/categories';

const footerServices = [
  'Cartes de visite',
  'Faire-part',
  "Cartons d'invitation",
  'Livrets de messe',
  'Cartes de correspondance',
  'Cartons de remerciement',
  'Menus & cartons de table',
  'Souvenir de communion',
];

const infoLinks = [
  { label: 'À propos', href: '#' },
  { label: 'Contact', href: '/contact' },
  { label: 'Mentions légales', href: '#' },
  { label: 'Politique de confidentialité', href: '#' },
];

export default async function Footer() {
  const categories = await getCategories();

  return (
    <footer className="bg-zinc-50 border-t border-zinc-100 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-10 max-w-[1440px]">
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand */}
          <div className="md:col-span-4 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-xl font-bold tracking-tight text-black"
              >
                Papeterie{' '}
                <span className="font-normal text-zinc-400 italic">
                  Anglaise
                </span>
              </Link>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                Impressions artisanales et papeterie d&apos;exception. Chaque
                pièce est façonnée avec soin, du faire-part à la carte de
                visite.
              </p>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/papeterieanglaise/"
                className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-black hover:border-zinc-400 transition-colors duration-200"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/people/Papeterie-Anglaise/100054532476203/"
                className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-black hover:border-zinc-400 transition-colors duration-200"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Impressions (services) */}
          <div className="md:col-span-3 flex flex-col gap-5">
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-semibold">
              Impressions
            </h3>
            <ul className="flex flex-col gap-2.5">
              {footerServices.map((label) => (
                <li key={label}>
                  <Link
                    href="/services"
                    className="text-sm text-zinc-600 hover:text-black transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections — from Payload CMS */}
          <div className="md:col-span-3 flex flex-col gap-5">
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-semibold">
              Collections
            </h3>
            {categories.length > 0 ? (
              <ul className="flex flex-col gap-2.5">
                {categories.slice(0, 8).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/produits?category=${cat.id}`}
                      className="text-sm text-zinc-600 hover:text-black transition-colors duration-200"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
                {categories.length > 8 && (
                  <li>
                    <Link
                      href="/produits"
                      className="text-sm text-zinc-400 hover:text-black transition-colors duration-200 italic"
                    >
                      Voir toutes les collections →
                    </Link>
                  </li>
                )}
              </ul>
            ) : (
              <Link
                href="/produits"
                className="text-sm text-zinc-600 hover:text-black transition-colors duration-200"
              >
                Voir nos produits
              </Link>
            )}
          </div>

          {/* Informations */}
          <div className="md:col-span-2 flex flex-col gap-5">
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-semibold">
              Informations
            </h3>
            <ul className="flex flex-col gap-2.5">
              {infoLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-600 hover:text-black transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-zinc-100 pt-8">
          <p className="text-xs text-zinc-400 font-light">
            &copy; {new Date().getFullYear()} Papeterie Anglaise. Tous droits
            réservés | BE 0403 526 532 | ERP
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-xs text-zinc-400 hover:text-black transition-colors duration-200"
            >
              Mentions légales
            </Link>
            <Link
              href="#"
              className="text-xs text-zinc-400 hover:text-black transition-colors duration-200"
            >
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
