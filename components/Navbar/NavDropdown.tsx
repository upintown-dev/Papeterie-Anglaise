'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { type NavLink } from './navLinks';

type Props = {
  activeMenu: number | null;
  navLinks: NavLink[];
};

export function NavDropdown({ activeMenu, navLinks }: Props) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeMenu !== null) {
      gsap.to(dropdownRef.current, {
        height: 'auto',
        opacity: 1,
        display: 'block',
        duration: 0.6,
        ease: 'power4.out',
      });
      gsap.fromTo(
        dropdownContentRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, delay: 0.1 }
      );
    } else {
      gsap.to(dropdownRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: 'power4.in',
        onComplete: () => {
          if (dropdownRef.current) dropdownRef.current.style.display = 'none';
        },
      });
    }
  }, [activeMenu]);

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full left-1/2 -translate-x-1/2 w-[60vw] bg-white border border-zinc-100 rounded-4xl shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden hidden opacity-0"
      style={{ height: 0 }}
    >
      <div ref={dropdownContentRef}>
        {activeMenu !== null && navLinks[activeMenu]?.content}
      </div>
    </div>
  );
}
