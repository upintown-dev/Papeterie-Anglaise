import Link from 'next/link';

const shopLinks = [
  { label: 'Carnets', href: '#' },
  { label: 'Stylos', href: '#' },
  { label: 'Encre', href: '#' },
  { label: 'Coffrets', href: '#' },
  { label: 'Agendas', href: '#' },
  { label: 'Cahiers', href: '#' },
];

const helpLinks = [
  { label: 'À propos', href: '#' },
  { label: 'Contact', href: '/contact' },
  { label: 'Livraison & Retours', href: '#' },
  { label: 'FAQ', href: '#' },
];

const legalLinks = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Confidentialité', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-100 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-10 max-w-[1440px]">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-black"
            >
              Papeterie{' '}
              <span className="font-normal text-zinc-400 italic">Anglaise</span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              L&apos;art de l&apos;écriture et du papier d&apos;exception. Une
              sélection rigoureuse pour les amoureux des belles choses.
            </p>
          </div>

          {/* Shop Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-semibold text-black tracking-tight">
              Boutique
            </h3>
            <ul className="flex flex-col gap-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div className="flex flex-col gap-6">
            <h3 className="font-semibold text-black tracking-tight">Aide</h3>
            <ul className="flex flex-col gap-3">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-black transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h3 className="font-semibold text-black tracking-tight">
              Newsletter
            </h3>
            <p className="text-zinc-500 text-sm">
              Inscrivez-vous pour recevoir nos nouveautés et offres exclusives.
            </p>
            <form className="flex w-full border-b border-zinc-200 focus-within:border-black transition-colors pb-2">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full bg-transparent outline-none text-sm placeholder:text-zinc-400 text-black"
              />
              <button
                type="button"
                className="text-zinc-400 hover:text-black transition-colors"
                aria-label="S'inscrire"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-t border-zinc-100 pt-10">
          <div className="flex gap-6 items-center">
            <p className="text-xs text-zinc-400 font-light">
              &copy; {new Date().getFullYear()} Papeterie Anglaise. Tous droits
              réservés | BE 0403 526 532 | ERP
            </p>
            <div className="hidden md:flex gap-4">
              {legalLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs text-zinc-400 hover:text-black transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6">
            <a
              href="#"
              className="text-zinc-400 hover:text-black transition-colors"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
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
              href="#"
              className="text-zinc-400 hover:text-black transition-colors"
              aria-label="Facebook"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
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

          {/* Mobile Legal Links (visible only on mobile) */}
          <div className="flex md:hidden gap-4 flex-wrap justify-center">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs text-zinc-400 hover:text-black transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
