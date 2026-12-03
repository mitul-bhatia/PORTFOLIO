'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import { motionAllowed } from './useFx';

/** Hero name that leans toward the cursor, with a gold extrusion that shifts the other way. */
export function FollowHeading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.closest<HTMLElement>('.hero');
    if (!el || !host) return;
    let frame = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      frame = 0;
      el.style.setProperty('--fx-ry', `${(tx * 9).toFixed(2)}deg`);
      el.style.setProperty('--fx-rx', `${(-ty * 7).toFixed(2)}deg`);
      el.style.setProperty('--fx-sx', `${(-tx * 14).toFixed(1)}px`);
      el.style.setProperty('--fx-sy', `${(-ty * 14).toFixed(1)}px`);
    };
    const onMove = (event: PointerEvent) => {
      if (!motionAllowed()) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      tx = Math.max(-1, Math.min(1, (event.clientX - cx) / (window.innerWidth / 2)));
      ty = Math.max(-1, Math.min(1, (event.clientY - cy) / (window.innerHeight / 2)));
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <h1 ref={ref} className="t-display fx-follow">
      {children}
    </h1>
  );
}
