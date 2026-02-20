'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export function NavCta() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const btnTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const btn = buttonRef.current;
    const circle = circleRef.current;
    const txt = btnTextRef.current;
    if (!btn || !circle || !txt) return;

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
  }, []);

  return (
    <Link
      ref={buttonRef}
      href="/contact"
      className="relative overflow-hidden bg-primary text-white px-7 py-3 rounded-full text-sm font-medium inline-block z-50"
    >
      <div
        ref={circleRef}
        className="absolute top-0 left-0 w-full h-full bg-black pointer-events-none"
      />
      <div
        className="relative h-6 overflow-hidden pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div ref={btnTextRef} className="flex flex-col">
          <span className="h-6 flex items-center justify-center">
            Contactez-nous
          </span>
          <span className="h-6 flex items-center justify-center">
            Contactez-nous
          </span>
        </div>
      </div>
    </Link>
  );
}
