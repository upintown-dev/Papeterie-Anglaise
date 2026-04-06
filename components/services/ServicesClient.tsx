// ServicesClient is no longer needed — sub-sections are now Server-Component-
// compatible (animations use CSS + IntersectionObserver, no GSAP at the page
// level). Import and render the sub-sections directly from ServicesPage.
//
// This file is kept as a re-export shim so that any future import paths  
// that reference ServicesClient continue to compile during the transition.
export { ServicesHero } from './ServicesHero';
export { ServicesDomains } from './ServicesDomains';
export { ServicesTechniques } from './ServicesTechniques';
export { ServicesClosing } from './ServicesClosing';
