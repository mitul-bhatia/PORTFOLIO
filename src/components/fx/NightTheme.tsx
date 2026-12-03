'use client';

import { useEffect } from 'react';

/**
 * Puts the page on the night ground while it is mounted, and sets one slow value as you scroll
 * (`--sp`, 0 to 1) that warms the background light from blue toward sunset.
 */
export function NightTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('night');
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      root.style.setProperty('--sp', Math.min(1, window.scrollY / max).toFixed(3));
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
      root.classList.remove('night');
      root.style.removeProperty('--sp');
    };
  }, []);
  return null;
}
