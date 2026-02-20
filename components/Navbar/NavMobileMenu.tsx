'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import gsap from 'gsap';
import { NavCta } from './NavCta';
import { usePathname } from 'next/navigation';
import { type NavLink } from './navLinks';

type Props = {
  navLinks: NavLink[];
  isOpen: boolean;
  onClose: () => void;
};

export function NavMobileMenu({ navLinks, isOpen, onClose }: Props) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const container = containerRef.current;
    const links = linksRef.current?.children;
    const cta = ctaRef.current;

    if (!container || !links || !cta) return;

    // Set initial state
    gsap.set(container, {
      clipPath: 'circle(0% at calc(100% - 2rem) 2rem)',
      visibility: 'hidden',
    });

    // Create timeline
    tl.current = gsap.timeline({ paused: true });

    tl.current
      .to(container, {
        visibility: 'visible',
        duration: 0,
      })
      .to(container, {
        clipPath: 'circle(150% at calc(100% - 2rem) 2rem)',
        duration: 0.8,
        ease: 'power3.inOut',
      })
      .from(
        links,
        {
          y: 60,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        },
        '-=0.4'
      )
      .from(
        cta,
        {
          y: 20,
          opacity: 0,
          duration: 0.5,
          ease: 'power3.out',
        },
        '-=0.3'
      );

    return () => {
      tl.current?.kill();
    };
  }, [mounted]);

  // Control animation
  useEffect(() => {
    if (!mounted) return;

    if (isOpen) {
      tl.current?.play();
      document.body.style.overflow = 'hidden';
    } else {
      tl.current?.reverse();
      document.body.style.overflow = '';
    }
  }, [isOpen, mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={containerRef}
      className="fixed inset-0 bg-white z-60 flex flex-col md:hidden overflow-hidden invisible"
    >
      <button
        onClick={onClose}
        className="absolute top-5 right-6 z-61 w-10 h-10 flex flex-col justify-center items-center gap-1.5"
        aria-label="Close menu"
      >
        <span className="w-6 h-0.5 bg-black rotate-45 translate-y-[4px]" />
        <span className="w-6 h-0.5 bg-black -rotate-45 -translate-y-[4px]" />
      </button>

      <div className="relative z-10 flex flex-col items-center h-full w-full">
        <div className="flex-1 flex flex-col items-center justify-center gap-16 w-full">
          <div ref={linksRef} className="flex flex-col items-center gap-6">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname?.startsWith(`${link.href}/`));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="group relative flex items-center gap-4"
                >
                  <div className="relative overflow-hidden">
                    <span
                      className={`block text-5xl md:text-6xl tracking-tight transition-transform duration-500 group-hover:-translate-y-full ${isActive ? 'font-medium text-primary' : 'font-light text-zinc-400'}`}
                    >
                      {link.label}
                    </span>
                    <span
                      className={`absolute top-0 left-0 block text-5xl md:text-6xl tracking-tight translate-y-full transition-transform duration-500 group-hover:translate-y-0 ${isActive ? 'font-medium text-primary' : 'font-light text-primary'}`}
                    >
                      {link.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div ref={ctaRef} onClick={onClose} className="scale-125">
            <NavCta />
          </div>
        </div>

        <div className="pb-10 flex flex-col items-center gap-4 text-zinc-400 text-sm font-light">
          <div className="flex gap-6">
            <a
              href="https://www.instagram.com/papeterieanglaise/"
              className="hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/people/Papeterie-Anglaise/100054532476203/"
              className="hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
          <p>Papeterie Anglaise &copy; {new Date().getFullYear()}</p>
        </div>
      </div>
    </div>,
    document.body
  );
}
