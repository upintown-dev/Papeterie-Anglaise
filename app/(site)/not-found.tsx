'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export default function NotFound() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const btnTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      titleRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.2 }
    )
      .fromTo(
        subtitleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.6'
      )
      .fromTo(
        buttonRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.6'
      );

    const btn = buttonRef.current;
    const circle = circleRef.current;
    const txt = btnTextRef.current;

    if (btn && circle && txt) {
      gsap.set(circle, { y: '101%', borderRadius: '50% 50% 0 0' });

      const onEnter = () => {
        gsap.to(circle, {
          y: '0%',
          borderRadius: '0%',
          duration: 0.5,
          ease: 'power4.out',
        });
        gsap.to(txt, { y: -24, duration: 0.4, ease: 'power3.out' });
      };

      const onLeave = () => {
        gsap.to(circle, {
          y: '-101%',
          borderRadius: '0 0 50% 50%',
          duration: 0.5,
          ease: 'power2.in',
          onComplete: () => {
            gsap.set(circle, { y: '101%', borderRadius: '50% 50% 0 0' });
          },
        });
        gsap.set(txt, { y: 0, delay: 0.2 });
      };

      btn.addEventListener('mouseenter', onEnter);
      btn.addEventListener('mouseleave', onLeave);

      return () => {
        btn.removeEventListener('mouseenter', onEnter);
        btn.removeEventListener('mouseleave', onLeave);
      };
    }
  }, []);

  return (
    <main className="flex flex-col h-screen items-center justify-center px-4 sm:px-6 relative overflow-hidden pt-16 sm:pt-20 md:pt-28 lg:pt-32 min-h-[calc(100vh-200px)]">
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, black 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 text-center max-w-2xl mx-auto flex flex-col items-center gap-5 sm:gap-6 md:gap-8">
        <h1
          ref={titleRef}
          className="text-[5rem] sm:text-[8rem] md:text-[12rem] lg:text-[16rem] xl:text-[20rem] leading-none font-bold text-primary opacity-0 select-none tracking-tighter"
        >
          404
        </h1>

        <p
          ref={subtitleRef}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-zinc-500 font-light opacity-0 max-w-xs sm:max-w-sm md:max-w-md mx-auto leading-relaxed"
        >
          Oups, cette page semble avoir été gommée de nos archives.
        </p>

        <Link
          ref={buttonRef}
          href="/"
          className="relative overflow-hidden bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm font-medium inline-block z-50 opacity-0 mt-2 sm:mt-4 group"
        >
          <div
            ref={circleRef}
            className="absolute top-0 left-0 w-full h-full bg-primary pointer-events-none"
          />
          <div
            className="relative h-6 overflow-hidden pointer-events-none"
            style={{ zIndex: 1 }}
          >
            <div ref={btnTextRef} className="flex flex-col">
              <span className="h-6 flex items-center justify-center">
                Retour à l&apos;accueil
              </span>
              <span className="h-6 flex items-center justify-center">
                Retour à l&apos;accueil
              </span>
            </div>
          </div>
        </Link>
      </div>
    </main>
  );
}
