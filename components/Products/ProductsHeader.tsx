'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ProductsHeader({
  categoryName,
}: {
  categoryName?: string;
} = {}) {
  const headerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    if (titleRef.current && textRef.current) {
      // Split text animation could be complex without plugins, so we'll do simple y/opacity
      tl.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 }
      ).fromTo(
        textRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.8'
      );
    }
  }, []);

  return (
    <header
      ref={headerRef}
      className="pt-24 pb-8 md:pt-32 md:pb-12 lg:py-40 lg:pb-16 text-center relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold tracking-tighter mb-6 text-zinc-900 leading-[0.9]"
        >
          {categoryName ? (
            <span className="italic font-light text-zinc-800">
              {categoryName}
            </span>
          ) : (
            <>
              Collection
              <br />
              <span className="italic font-light text-zinc-800">Papeterie</span>
            </>
          )}
        </h1>
        <p
          ref={textRef}
          className="max-w-xl mx-auto text-lg md:text-xl text-zinc-600 font-light leading-relaxed"
        >
          L&apos;art de l&apos;écriture sublimé par une sélection rigoureuse
          d&apos;objets intemporels.
        </p>
      </div>

      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full z-0 pointer-events-none select-none overflow-hidden flex justify-center items-center">
        <span className="text-[35vw] font-serif font-bold tracking-tighter text-zinc-900 opacity-[0.06] leading-none">
          &
        </span>
      </div>
    </header>
  );
}
