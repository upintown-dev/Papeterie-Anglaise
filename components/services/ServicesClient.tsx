'use client';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ServicesHero } from './ServicesHero';
import { ServicesDomains } from './ServicesDomains';
import { ServicesTechniques } from './ServicesTechniques';
import { ServicesClosing } from './ServicesClosing';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ServicesClient() {
  return (
    <div className="min-h-screen">
      <ServicesHero />
      <ServicesDomains />
      <ServicesTechniques />
      <ServicesClosing />
    </div>
  );
}
