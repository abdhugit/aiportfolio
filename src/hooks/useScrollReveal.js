import { useEffect, useRef, useState } from 'react';

/**
 * Reveals an element once when it enters the viewport via IntersectionObserver.
 * Immediately returns visible=true if `prefers-reduced-motion: reduce` is enabled
 * or if IntersectionObserver is unavailable.
 */
function useScrollReveal(options = {}) {
  const { threshold = 0.1, rootMargin = '0px 0px -60px 0px' } = options;
  const ref = useRef(null);

  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const lacksObserver = typeof IntersectionObserver === 'undefined';
    return prefersReducedMotion || lacksObserver;
  });

  useEffect(() => {
    if (isVisible) return;

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [isVisible, threshold, rootMargin]);

  return { ref, isVisible };
}

export default useScrollReveal;
