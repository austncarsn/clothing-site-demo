/**
 * useIntersectionObserver Hook
 * Efficient lazy loading and scroll-based animations
 * Prevents unnecessary rendering and improves performance
 */

import { useEffect, useRef, useState } from 'react';

interface UseIntersectionObserverProps {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  freezeOnceVisible?: boolean;
}

/**
 * Custom hook for intersection observer
 * Useful for lazy loading, scroll animations, and infinite scroll
 * 
 * @param options - Intersection observer options
 * @returns [ref, isIntersecting, entry]
 */
export function useIntersectionObserver({
  threshold = 0.1,
  root = null,
  rootMargin = '0px',
  freezeOnceVisible = false,
}: UseIntersectionObserverProps = {}) {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef<Element | null>(null);
  const frozen = useRef(false);

  useEffect(() => {
    const node = elementRef.current;
    const hasIOSupport = !!window.IntersectionObserver;

    // Don't observe if already visible and frozen
    if (!hasIOSupport || frozen.current || !node) {
      return;
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const [observerEntry] = entries;
      setEntry(observerEntry);
      setIsIntersecting(observerEntry.isIntersecting);

      // Freeze if element becomes visible and freezeOnceVisible is true
      if (observerEntry.isIntersecting && freezeOnceVisible) {
        frozen.current = true;
      }
    };

    const observerOptions = { threshold, root, rootMargin };
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, freezeOnceVisible]);

  return [elementRef, isIntersecting, entry] as const;
}
