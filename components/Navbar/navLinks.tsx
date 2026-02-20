import { ScrollableCategoryGrid } from './ScrollableCategoryGrid';
import type { NavCategory } from '@/lib/categories';

export type NavLink = {
  href: string;
  label: string;
  hasDropdown: boolean;
  content?: React.ReactNode;
};

/** Builds nav links with dynamic categories from Payload. */
export function getNavLinks(categories: NavCategory[]): NavLink[] {
  return [
    { href: '/', label: 'Accueil', hasDropdown: false },
    {
      href: '/services',
      label: 'Nos services',
      hasDropdown: true,
      content: (
        <div className="grid grid-cols-3 gap-10 p-12">
          <div className="col-span-1">
            <h3 className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-6 font-bold">
              Expertise
            </h3>
            <ul className="space-y-4">
              {[
                'Design Éditorial',
                'Papeterie de Luxe',
                'Identité Visuelle',
              ].map((item) => (
                <li
                  key={item}
                  className="text-xl text-black font-medium hover:text-primary cursor-pointer transition-colors leading-none"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 bg-zinc-50 rounded-3xl p-8 flex items-center justify-center border border-zinc-100">
            <p className="text-zinc-500 text-center max-w-sm text-lg italic">
              &quot;Chaque détail compte. Nous transformons vos idées en
              supports tactiles d&apos;exception.&quot;
            </p>
          </div>
        </div>
      ),
    },
    {
      href: '/produits',
      label: 'Nos produits',
      hasDropdown: true,
      content: <ScrollableCategoryGrid items={categories} />,
    },
  ];
}

/** Default nav links when no categories (fallback for client init) */
export const defaultNavLinks: NavLink[] = getNavLinks([]);
