'use client';

import { useEffect, useRef, useState } from 'react';

/** True when the pointer is a mouse or trackpad that can hover. */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(m.matches);
    update();
    m.addEventListener('change', update);
    return () => m.removeEventListener('change', update);
  }, []);
  return fine;
}

/** Motion is allowed when the visitor has not asked for less and has not paused it on the site. */
export function motionAllowed() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return document.documentElement.dataset.motion !== 'off';
}

/** Scroll progress of an element: 0 when its top enters the bottom of the screen, 1 at `end` (fraction of viewport height from the top). */
export function useScrollProgress<T extends HTMLElement>(start = 1, end = 0.3) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const from = vh * start;
      const to = vh * end;
      const p = Math.min(1, Math.max(0, (from - rect.top) / (from - to)));
      el.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [start, end]);
  return ref;
}
