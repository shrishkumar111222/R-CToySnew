import { useEffect, useRef, useState, useCallback } from 'react';

interface ScrollRevealOptions {
  triggerOnce?: boolean;
  threshold?: number;
  rootMargin?: string;
}

export function useScrollReveal({
  triggerOnce = true,
  threshold = 0.1,
  rootMargin = '0px',
}: ScrollRevealOptions = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const handleIntersection = useCallback(
    ([entry]: IntersectionObserverEntry[]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      } else if (!triggerOnce) {
        setIsVisible(false);
      }
    },
    [triggerOnce]
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Respect prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      // Use a microtask to avoid sync setState in effect body
      queueMicrotask(() => setIsVisible(true));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        handleIntersection(entries);
        if (entries[0]?.isIntersecting && triggerOnce && element) {
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [triggerOnce, threshold, rootMargin, handleIntersection]);

  return { ref, isVisible };
}
