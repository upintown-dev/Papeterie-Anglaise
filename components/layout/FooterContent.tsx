'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Category = { id: number | string; name: string };

type FooterContentProps = {
  categories: Category[];
};

const MAPS_URL =
  'https://maps.google.com/?q=Pl.+Saint-Lambert+16/B,+1200+Bruxelles';

const footerServices = [
  'Cartes de visite',
  'Faire-part',
  "Cartons d'invitation",
  'Livrets de messe',
  'Cartes de correspondance',
  'Cartons de remerciement',
  'Menus & cartons de table',
  'Souvenirs de communion',
];

const infoLinks = [
  { label: 'Contact', href: '/contact' },
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Politique de confidentialité', href: '/politique-de-confidentialite' },
];

export function FooterContent({ categories }: FooterContentProps) {
  const footerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const colsRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const brand = brandRef.current;
      const cols = colsRef.current ? Array.from(colsRef.current.children) : [];
      const bottom = bottomRef.current;
      if (!brand || !cols.length || !bottom) return;

      gsap.set(brand, { opacity: 0, y: 24 });
      gsap.set(cols, { opacity: 0, y: 20 });
      gsap.set(bottom, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.to(brand, { opacity: 1, y: 0, duration: 0.8 })
        .to(cols, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 }, 0.2)
        .to(bottom, { opacity: 1, duration: 0.5 }, 0.6);
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="bg-zinc-50 border-t border-zinc-100 pt-16 pb-10"
    >
      <div className="container mx-auto px-6 md:px-10 max-w-[1440px]">
        {/* Brand headline */}
        <div ref={brandRef} className="mb-12 border-b border-zinc-100 pb-12">
          <p className="text-[11px] tracking-[0.3em] uppercase text-zinc-400 mb-5">
            Bruxelles &mdash; Depuis 1870
          </p>
          <Link href="/" className="group inline-block">
            <Image
              src="/images/logo.svg"
              alt="Papeterie Anglaise"
              width={220}
              height={80}
              className="h-10 sm:h-12 md:h-14 lg:h-32 xl:h-18 w-auto max-w-full object-contain"
            />
          </Link>
        </div>

        {/* Columns */}
        <div
          ref={colsRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14"
        >
          {/* Brand details */}
          <div className="md:col-span-4 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                Impressions artisanales et papeterie d&apos;exception à
                Woluwe-Saint-Lambert. Chaque pièce est façonnée avec soin, du
                faire-part à la carte de visite.
              </p>
              <address className="not-italic flex flex-col gap-1">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-start gap-2 text-sm text-zinc-500 hover:text-black transition-colors duration-200"
                >
                  <svg
                    className="w-3.5 h-3.5 mt-0.5 shrink-0 text-zinc-400 group-hover:text-black transition-colors duration-200"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                  <span>
                    Pl. Saint-Lambert 16/B
                    <br />
                    1200 Bruxelles
                  </span>
                </a>
              </address>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/papeterieanglaise/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                style={{
                  background:
                    'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/people/Papeterie-Anglaise/100054532476203/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                style={{ background: '#1877F2' }}
              >
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Impressions */}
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

          {/* Collections */}
          <div className="md:col-span-3 flex flex-col gap-5">
            <h3 className="text-[10px] tracking-[0.2em] uppercase text-zinc-400 font-semibold">
              Collections
            </h3>
            {categories.length > 0 ? (
              <ul className="flex flex-col gap-2.5">
                {categories.slice(0, 8).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/produits/${cat.slug}`}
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
        <div
          ref={bottomRef}
          className="grid grid-cols-1 md:grid-cols-3 items-center gap-4 border-t border-zinc-100 pt-8"
        >
          {/* Copyright — gauche */}
          <p className="text-xs text-zinc-400 font-light">
            &copy; {new Date().getFullYear()} Papeterie Anglaise.
            Tous droits réservés &nbsp;·&nbsp; BE 0403 526 532
          </p>

          {/* Signature Upintown — centre */}
          <div className="flex items-center justify-start md:justify-center gap-2">
            <span className="text-[10px] tracking-[0.1em] text-zinc-300">
              Conçu &amp; développé par
            </span>
            {/*
              Pour remplacer ce texte par votre logo :
              1. Déposez votre logo SVG dans public/images/upintown.svg
              2. Remplacez le <a> ci-dessous par :
                 <a href="https://upintown.dev" target="_blank" rel="noopener noreferrer">
                   <Image src="/images/upintown.svg" alt="Upintown" width={80} height={16} className="h-4 w-auto opacity-40 hover:opacity-70 transition-opacity" />
                 </a>
            */}
            <a
              href="https://upintown.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] tracking-[0.12em] uppercase text-zinc-400 hover:text-zinc-800 transition-colors duration-200"
            >
              Upintown.dev
            </a>
          </div>

          {/* Liens légaux — droite */}
          <div className="flex gap-6 md:justify-end">
            <Link
              href="/mentions-legales"
              className="text-xs text-zinc-400 hover:text-black transition-colors duration-200"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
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
