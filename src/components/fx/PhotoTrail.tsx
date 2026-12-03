'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { motionAllowed, useFinePointer } from './useFx';

/** Project screenshots fall away behind the cursor as it moves over the list. Mouse only. */
export function PhotoTrail({ images, children }: { images: string[]; children: ReactNode }) {
  const host = useRef<HTMLDivElement | null>(null);
  const fine = useFinePointer();

  useEffect(() => {
    const el = host.current;
    if (!el || !fine || images.length === 0) return;
    let index = 0;
    let last = { x: -999, y: -999 };
    let loaded = false;
    const pool: HTMLImageElement[] = [];

    const preload = () => {
      if (loaded) return;
      loaded = true;
      for (let i = 0; i < 6; i++) {
        const img = document.createElement('img');
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.className = 'fx-trail-img';
        img.decoding = 'async';
        el.appendChild(img);
        pool.push(img);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!motionAllowed()) return;
      preload();
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (Math.hypot(x - last.x, y - last.y) < 130) return;
      last = { x, y };
      const img = pool[index % pool.length];
      img.src = images[index % images.length];
      index++;
      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
      img.style.setProperty('--tilt', `${((index % 5) - 2) * 3}deg`);
      img.classList.remove('is-live');
      void img.offsetWidth;
      img.classList.add('is-live');
    };
    el.addEventListener('pointermove', onMove);
    return () => {
      el.removeEventListener('pointermove', onMove);
      pool.forEach((img) => img.remove());
    };
  }, [fine, images]);

  return (
    <div ref={host} className="fx-trail">
      {children}
    </div>
  );
}
