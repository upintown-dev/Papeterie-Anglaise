/**
 * GSAP singleton — import from here instead of from 'gsap' directly.
 * This ensures plugins are registered exactly once, reducing module
 * evaluation overhead and eliminating duplicate registrations across
 * the 10+ components that previously each called gsap.registerPlugin().
 */
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, useGSAP, ScrollTrigger };
