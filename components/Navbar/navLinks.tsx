import { ScrollableCategoryGrid } from './ScrollableCategoryGrid';
import { ServiceDropdown } from './ServiceDropdown';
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
      content: <ServiceDropdown />,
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
