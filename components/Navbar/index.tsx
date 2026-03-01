'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { getNavLinks } from './navLinks';
import type { NavCategory } from '@/lib/categories';
import { NavCta } from './NavCta';
import { NavDropdown } from './NavDropdown';
import { NavMobileMenu } from './NavMobileMenu';
import Image from 'next/image';

type NavbarProps = {
  categories?: NavCategory[];
};

export default function Navbar({ categories = [] }: NavbarProps) {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = getNavLinks(categories);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const links = document.querySelectorAll('.nav-item');
      links.forEach((link) => {
        const content = link.querySelector('.nav-content');
        if (!content) return;

        const enterHandler = () =>
          gsap.to(content, {
            y: '-50%',
            duration: 0.4,
            ease: 'power3.out',
            force3D: true,
          });
        const leaveHandler = () =>
          gsap.to(content, {
            y: '0%',
            duration: 0.4,
            ease: 'power3.out',
            force3D: true,
          });

        link.addEventListener('mouseenter', enterHandler);
        link.addEventListener('mouseleave', leaveHandler);
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-zinc-50 border-b border-zinc-100">
        <nav
          className="relative flex items-center justify-between px-6 md:px-10 py-3 max-w-[1440px] mx-auto"
          onMouseLeave={() => setActiveMenu(null)}
        >
          {/* Logo */}
          <Link
            href="/"
            className="relative z-10 shrink-0 block w-[12.8rem] h-14 lg:w-66 lg:h-18 text-black"
          >
            <Image
              src="/images/logo.svg"
              alt="Papeterie Anglaise"
              fill
              className="object-contain object-left"
            />
          </Link>

          {/* Navigation Desktop */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link, index) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname?.startsWith(`${link.href}/`));
              return (
                <div
                  key={link.href}
                  className="relative py-2"
                  onMouseEnter={() =>
                    link.hasDropdown
                      ? setActiveMenu(index)
                      : setActiveMenu(null)
                  }
                >
                  <Link
                    href={link.href}
                    className="nav-item relative h-5 overflow-hidden flex flex-col group will-change-transform"
                  >
                    <div
                      className={`nav-content flex flex-col transition-colors duration-300 ${isActive ? 'text-primary' : 'text-zinc-500 hover:text-primary'}`}
                    >
                      <span
                        className={`text-base h-5 flex items-center ${isActive ? 'font-bold' : 'font-medium'}`}
                      >
                        {link.label}
                      </span>
                      <span
                        className={`text-base h-5 flex items-center text-primary ${isActive ? 'font-bold' : 'font-medium'}`}
                      >
                        {link.label}
                      </span>
                    </div>
                    {isActive && (
                      <div className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary" />
                    )}
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Bouton CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <NavCta />
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden z-61 relative w-10 h-10 flex flex-col justify-center items-center gap-1.5 group"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <span
                className={`w-6 h-0.5 bg-black transition-all duration-300 ease-out ${
                  isMenuOpen ? 'rotate-45 translate-y-[4px]' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-black transition-all duration-300 ease-out ${
                  isMenuOpen ? '-rotate-45 -translate-y-[4px]' : ''
                }`}
              />
            </button>
          </div>

          {/* Mega menu */}
          <NavDropdown activeMenu={activeMenu} navLinks={navLinks} />
        </nav>
      </header>

      {/* Mobile Menu Overlay - Rendered via Portal in component */}
      <NavMobileMenu
        navLinks={navLinks}
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}
