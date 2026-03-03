'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCookieConsent } from '@/lib/cookie-consent';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MAPS_URL =
  'https://maps.google.com/?q=Place+Saint-Lambert+16+B,+1200+Woluwe-Saint-Lambert,+Bruxelles';

const GOOGLE_MAPS_EMBED =
  'https://maps.google.com/maps?q=Place+Saint-Lambert+16B,+1200+Woluwe-Saint-Lambert,+Belgium&t=&z=16&ie=UTF8&iwloc=&output=embed';

// Fallback sans cookies tiers — affiché jusqu'à l'acceptation
const OSM_EMBED =
  'https://www.openstreetmap.org/export/embed.html?bbox=4.423%2C50.8488%2C4.4334%2C50.8548&layer=mapnik&marker=50.8518%2C4.4284';

const hours = [
  { day: 'Lundi', time: 'Fermé', muted: true },
  { day: 'Mardi — Samedi', time: '11h – 13h & 14h – 18h', muted: false },
  { day: 'Dimanche', time: 'Fermé', muted: true },
];

export function ContactInfo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { consent } = useCookieConsent();

  useGSAP(
    () => {
      const children = sectionRef.current?.querySelectorAll('.animate-in');
      if (!children?.length) return;
      gsap.set(children, { opacity: 0, y: 20 });
      gsap.to(children, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef} className="flex flex-col gap-5">
      {/* Contact blocks */}
      <div className="animate-in flex flex-col gap-4 pb-5 border-b border-zinc-100">
        {/* Address */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400">
            Adresse
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-700 hover:text-primary transition-colors duration-200 leading-relaxed"
          >
            Place Saint-Lambert 16 B
            <br />
            1200 Woluwe-Saint-Lambert
            <br />
            Bruxelles
          </a>
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400">
            Téléphone
          </p>
          <a
            href="tel:+3225121871"
            className="text-sm text-zinc-700 hover:text-primary transition-colors duration-200"
          >
            02 512 18 71
          </a>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400">
            Email
          </p>
          <a
            href="mailto:info@papeterieanglaise.com"
            className="text-sm text-zinc-700 hover:text-primary transition-colors duration-200"
          >
            info@papeterieanglaise.com
          </a>
        </div>

        {/* Hours */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-400">
            Horaires
          </p>
          <div className="flex flex-col border-t border-zinc-100">
            {hours.map(({ day, time, muted }) => (
              <div
                key={day}
                className="flex items-center justify-between py-1.5 border-b border-zinc-100"
              >
                <span
                  className={`text-sm ${muted ? 'text-zinc-400' : 'text-zinc-700'}`}
                >
                  {day}
                </span>
                <span
                  className={`text-sm ${muted ? 'text-zinc-400' : 'text-zinc-700'}`}
                >
                  {time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Carte : Google Maps si consentement accepté, OSM sinon */}
      <div className="animate-in flex flex-col gap-2">
        <div className="relative overflow-hidden bg-zinc-100 w-full h-64">
          {consent === 'accepted' ? (
            <iframe
              src={GOOGLE_MAPS_EMBED}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Papeterie Anglaise — Place Saint-Lambert, Bruxelles"
            />
          ) : (
            <iframe
              src={OSM_EMBED}
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Papeterie Anglaise — Place Saint-Lambert, Bruxelles"
            />
          )}
        </div>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] tracking-[0.15em] text-zinc-400 hover:text-primary transition-colors duration-200 uppercase mt-1"
        >
          Ouvrir dans Google Maps →
        </a>
      </div>
    </div>
  );
}
