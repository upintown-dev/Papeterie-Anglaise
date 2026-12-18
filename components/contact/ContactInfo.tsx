'use client';

import { useRef } from 'react';
import { useReveal } from '@/lib/useReveal';
import { useCookieConsent } from '@/lib/cookie-consent';
import Link from 'next/link';

const MAPS_URL =
  'https://maps.google.com/?q=Place+Saint-Lambert+16+B,+1200+Woluwe-Saint-Lambert,+Bruxelles';

const GOOGLE_MAPS_EMBED =
  'https://maps.google.com/maps?q=Place+Saint-Lambert+16B,+1200+Woluwe-Saint-Lambert,+Belgium&t=&z=16&ie=UTF8&iwloc=&output=embed';

// Fallback sans cookies tiers — affiché jusqu'à l'acceptation
const OSM_EMBED =
  'https://www.openstreetmap.org/export/embed.html?bbox=4.4308%2C50.8384%2C4.4412%2C50.8444&layer=mapnik&marker=50.84135%2C4.43597';

type ContactInfoProps = {
  hours: { day: string; time: string; closed: boolean }[];
  telephone: string;
};

export function ContactInfo({ hours, telephone }: ContactInfoProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { consent } = useCookieConsent();

  useReveal(sectionRef);

  return (
    <div ref={sectionRef} className="flex flex-col gap-5 reveal">
      {/* Contact blocks */}
      <div className="flex flex-col gap-4 pb-5 border-b border-zinc-100">
        {/* Address */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-500">
            Adresse
          </p>
          <Link
            href={MAPS_URL}
            className="text-sm text-zinc-700 hover:text-primary transition-colors duration-200 leading-relaxed"
          >
            Place Saint-Lambert 16 B
            <br />
            1200 Woluwe-Saint-Lambert
            <br />
            Bruxelles
          </Link>
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-500">
            Téléphone
          </p>
          <Link
            href={`tel:${telephone.replace(/[^\d+]/g, '')}`}
            className="text-sm text-zinc-700 hover:text-primary transition-colors duration-200"
          >
            {telephone}
          </Link>
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-500">
            Email
          </p>
          <Link
            href="mailto:papeterieanglaise@gmail.com"
            className="text-sm text-zinc-700 hover:text-primary transition-colors duration-200"
          >
            papeterieanglaise@gmail.com
          </Link>
        </div>

        {/* Hours */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] tracking-[0.2em] uppercase text-zinc-500">
            Horaires
          </p>
          <div className="flex flex-col border-t border-zinc-100">
            {hours.map(({ day, time, closed }) => (
              <div
                key={day}
                className="flex items-center justify-between py-1.5 border-b border-zinc-100"
              >
                <span
                  className={`text-sm ${closed ? 'text-zinc-400' : 'text-zinc-700'}`}
                >
                  {day}
                </span>
                <span
                  className={`text-sm ${closed ? 'text-zinc-400' : 'text-zinc-700'}`}
                >
                  {time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Carte : Google Maps si consentement accepté, OSM sinon */}
      <div className="flex flex-col gap-2">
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
        <Link
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] tracking-[0.15em] text-zinc-500 hover:text-primary transition-colors duration-200 uppercase mt-1"
        >
          Ouvrir dans Google Maps →
        </Link>
      </div>
    </div>
  );
}
