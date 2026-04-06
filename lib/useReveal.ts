import { useEffect, type RefObject } from 'react';

/**
 * Adds the `is-visible` CSS class to the referenced element when it enters
 * the viewport (once). Use with the `.reveal` or `.reveal-stagger` utility
 * classes defined in globals.css to get zero-JS-overhead scroll animations.
 */
export function useReveal(
  ref: RefObject<Element | null>,
  options?: IntersectionObserverInit
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If the element is already in view on mount (e.g. above-the-fold), reveal immediately
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.1, ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
