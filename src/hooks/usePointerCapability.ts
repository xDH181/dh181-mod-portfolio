import { useEffect, useState } from 'react';

export interface PointerCapability {
  hasFinePointer: boolean;
  prefersReducedMotion: boolean;
}

export function usePointerCapability(): PointerCapability {
  const [state, setState] = useState<PointerCapability>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return { hasFinePointer: false, prefersReducedMotion: false };
    }
    return {
      hasFinePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
      prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setState({
        hasFinePointer: pointerQuery.matches,
        prefersReducedMotion: motionQuery.matches,
      });
    };

    pointerQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);
    return () => {
      pointerQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, []);

  return state;
}
