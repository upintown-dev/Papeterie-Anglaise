'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { type NavLink } from './navLinks';

gsap.registerPlugin(useGSAP);

type Props = {
  activeMenu: number | null;
  navLinks: NavLink[];
};

export function NavDropdown({ activeMenu, navLinks }: Props) {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownContentRef = useRef<HTMLDivElement>(null);
  const prevActiveMenuRef = useRef<number | null>(null);
  const isInitialized = useRef(false);

  useGSAP(
    () => {
      const dropdown = dropdownRef.current;
      const content = dropdownContentRef.current;
      if (!dropdown || !content) return;

      if (activeMenu !== null) {
        const isSwitching = prevActiveMenuRef.current !== null;

        if (!isSwitching) {
          // First open: full entry animation
          gsap.set(dropdown, { display: 'block' });
          gsap.fromTo(
            dropdown,
            { height: 0, opacity: 0 },
            {
              height: 'auto',
              opacity: 1,
              duration: 0.5,
              ease: 'power3.out',
              force3D: true,
            }
          );
          gsap.fromTo(
            content,
            { opacity: 0, y: 15 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: 'power3.out',
              delay: 0.08,
              force3D: true,
            }
          );
        } else {
          // Switching: adjust container height + crossfade content
          gsap.to(dropdown, {
            height: 'auto',
            duration: 0.3,
            ease: 'power2.inOut',
            force3D: true,
          });
          gsap.fromTo(
            content,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.25,
              ease: 'power2.out',
              force3D: true,
            }
          );
        }
      } else if (isInitialized.current) {
        // Close
        gsap.to(dropdown, {
          height: 0,
          opacity: 0,
          duration: 0.35,
          ease: 'power3.inOut',
          force3D: true,
          onComplete: () => {
            if (dropdown) dropdown.style.display = 'none';
          },
        });
      }

      prevActiveMenuRef.current = activeMenu;
      isInitialized.current = true;
    },
    { dependencies: [activeMenu], revertOnUpdate: false }
  );

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full left-1/2 -translate-x-1/2 w-[60vw] bg-white border border-zinc-100 rounded-4xl shadow-[0_30px_80px_rgba(0,0,0,0.08)] overflow-hidden hidden will-change-[height,opacity]"
      style={{ height: 0 }}
    >
      <div ref={dropdownContentRef} className="will-change-[transform,opacity]">
        {activeMenu !== null && navLinks[activeMenu]?.content}
      </div>
    </div>
  );
}
