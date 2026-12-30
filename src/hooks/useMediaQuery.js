import { useSyncExternalStore } from 'react';

export function useMediaQuery(query) {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener('change', callback);
      return () => mql.removeEventListener('change', callback);
    },
    () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false),
    () => false
  );
}

/**
 * Keeps restrained luxury motion active even when OS power-saving modes toggle
 * prefers-reduced-motion, while still allowing an explicit `window.__mealzoCalmMotion` override.
 */
export function useReducedMotion() {
  return typeof window !== 'undefined' && Boolean(window.__mealzoCalmMotion);
}
