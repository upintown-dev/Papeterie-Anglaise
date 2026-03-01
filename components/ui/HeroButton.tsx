'use client';

import Link from 'next/link';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

type HeroButtonProps = {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary';
};

export function HeroButton({
  href,
  label,
  variant = 'primary',
}: HeroButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const txtRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const btn = buttonRef.current;
    const circle = circleRef.current;
    const txt = txtRef.current;
    if (!btn || !circle || !txt) return;

    gsap.set(circle, { y: '101%', borderRadius: '50% 50% 0 0' });

    const onEnter = () => {
      gsap.to(circle, {
        y: '0%',
        borderRadius: '0%',
        duration: 0.5,
        ease: 'power4.out',
        overwrite: 'auto',
      });
      gsap.to(txt, {
        y: -24,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    const onLeave = () => {
      gsap.to(circle, {
        y: '-101%',
        borderRadius: '0 0 50% 50%',
        duration: 0.5,
        ease: 'power2.in',
        overwrite: 'auto',
        onComplete: () => {
          gsap.set(circle, { y: '101%', borderRadius: '50% 50% 0 0' });
        },
      });
      gsap.to(txt, {
        y: 0,
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    btn.addEventListener('mouseenter', onEnter);
    btn.addEventListener('mouseleave', onLeave);

    return () => {
      btn.removeEventListener('mouseenter', onEnter);
      btn.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const baseClasses =
    variant === 'primary'
      ? 'bg-primary text-white'
      : 'bg-zinc-50 border border-zinc-200 text-black';

  const fillClass = variant === 'primary' ? 'bg-black' : 'bg-primary';

  return (
    <Link
      ref={buttonRef}
      href={href}
      className={`relative overflow-hidden ${baseClasses} px-7 py-4 rounded-full text-sm font-medium inline-block`}
    >
      <div
        ref={circleRef}
        className={`absolute top-0 left-0 w-full h-full ${fillClass} pointer-events-none`}
      />
      <div
        className="relative h-6 overflow-hidden pointer-events-none"
        style={{ zIndex: 1 }}
      >
        <div ref={txtRef} className="flex flex-col">
          <span className="h-6 flex items-center justify-center">{label}</span>
          <span
            className={`h-6 flex items-center justify-center ${variant === 'secondary' ? 'text-white' : ''}`}
          >
            {label}
          </span>
        </div>
      </div>
    </Link>
  );
}
