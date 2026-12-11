'use client';

import { useRef } from 'react';
import { GradientOverlay } from '@/components/ui/GradientOverlay';
import { useReveal } from '@/lib/useReveal';

const GOOGLE_LISTING_URL =
  'https://www.google.com/maps/search/?api=1&query=Papeterie+Anglaise+Place+Saint-Lambert+16+Woluwe-Saint-Lambert';

// Shown until reviews are added from the dashboard
const DEFAULT_REVIEWS = [
  {
    name: 'Isabelle M.',
    text: "J'ai découvert un endroit merveilleux, où l'on trouve des articles d'une grande qualité et d'une belle élégance, et où les propriétaires vous accueillent avec une gentillesse et un professionnalisme remarquables. J'ai été ravie de ma visite et ne manquerai pas d'y retourner !",
  },
  {
    name: 'Camille L.',
    text: 'Je suis absolument ravie de mes invitations de mariage ! Le résultat a dépassé toutes mes attentes : élégant, raffiné, et parfaitement en accord avec le thème de notre mariage.',
  },
  {
    name: 'Thomas B.',
    text: "Une boutique incontournable pour les amateurs de stylos. J'y ai trouvé un stylo plume et une bouteille d'encre magnifiques. Le propriétaire est accueillant et passionné — il m'a guidé avec enthousiasme vers la plume idéale. Je recommande vivement !",
  },
];

function Stars() {
  return (
    <span role="img" aria-label="5 étoiles sur 5" className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-amber-400"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

type TestimonialsSectionProps = {
  avis: { name: string; text: string }[];
  googleNote: number | null;
  googleAvis: number | null;
};

export function TestimonialsSection({
  avis,
  googleNote,
  googleAvis,
}: TestimonialsSectionProps) {
  const reviews = avis.length > 0 ? avis : DEFAULT_REVIEWS;
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useReveal(headerRef);
  useReveal(cardsRef);

  return (
    <section className="relative py-16 lg:py-24 border-t border-zinc-100 overflow-hidden">
      <GradientOverlay position="left" />
      <div className="container mx-auto max-w-[1440px] px-6 md:px-10 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 lg:mb-16 reveal"
        >
          <div className="flex flex-col gap-3">
            <p className="text-[11px] tracking-[0.25em] uppercase text-zinc-500 font-semibold">
              Avis clients
            </p>
            <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-zinc-900">
              Ce qu&apos;ils disent de nous
            </h2>
          </div>

          {/* Google badge */}
          <a
            href={GOOGLE_LISTING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-zinc-500 hover:text-zinc-900 transition-colors duration-200"
          >
            <svg
              className="w-5 h-5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span className="text-[11px] tracking-[0.15em] uppercase">
              {googleNote && googleAvis
                ? `${googleNote.toLocaleString('fr-BE')}/5 — ${googleAvis} avis sur Google`
                : 'Voir nos avis sur Google'}
            </span>
          </a>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-100 reveal-stagger"
        >
          {reviews.map((review) => (
            <article
              key={review.text}
              className="flex flex-col gap-6 p-8 lg:p-10 bg-zinc-50 hover:bg-white transition-colors duration-500"
            >
              <Stars />

              {/* Quote */}
              <blockquote className="flex-1 relative">
                <span
                  className="absolute -top-2 -left-1 font-serif text-6xl text-zinc-200 leading-none select-none"
                  aria-hidden
                >
                  &ldquo;
                </span>
                <p className="font-serif text-zinc-700 text-[15px] leading-relaxed pt-6">
                  {review.text}
                </p>
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-100">
                <div
                  aria-hidden
                  className="w-9 h-9 rounded-full bg-zinc-200 text-zinc-600 font-serif text-sm flex items-center justify-center shrink-0"
                >
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="text-[13px] font-medium text-zinc-800">
                    {review.name}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
