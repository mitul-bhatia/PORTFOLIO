'use client';

import { useEffect, useRef } from 'react';
import { PROFILE } from '@/content/profile';
import { motionAllowed, useScrollProgress } from './useFx';

type Ring = { x: number; y: number; r: number; a: number };

/**
 * A dusk band between sections. Scrolling sets the sun into the water (sunset scroll);
 * moving or tapping on the water sends rings across it (pond ripple).
 */
export function Horizon() {
  const band = useScrollProgress<HTMLElement>(1, 0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const rings: Ring[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = { x: -999, y: -999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = () => {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.r += 1.6;
        ring.a -= 0.011;
        if (ring.a <= 0) {
          rings.splice(i, 1);
          continue;
        }
        for (let k = 0; k < 3; k++) {
          const r = ring.r - k * 9;
          if (r <= 0) continue;
          ctx.beginPath();
          ctx.ellipse(ring.x, ring.y, r * 1.9, r * 0.5, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(246, 243, 236, ${ring.a * (1 - k * 0.3)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
      if (rings.length) raf = requestAnimationFrame(frame);
    };
    const drop = (x: number, y: number) => {
      if (!motionAllowed()) return;
      if (rings.length > 14) rings.shift();
      rings.push({ x, y, r: 2, a: 0.55 });
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const local = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const onMove = (event: PointerEvent) => {
      const { x, y } = local(event);
      if (Math.hypot(x - last.x, y - last.y) < 46) return;
      last = { x, y };
      drop(x, y);
    };
    const onDown = (event: PointerEvent) => {
      const { x, y } = local(event);
      drop(x, y);
    };
    resize();
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', resize);
    return () => {
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={band} className="fx-horizon" aria-labelledby="horizon-heading">
      <div className="fx-sky" aria-hidden="true">
        <div className="fx-sun" />
      </div>
      <div className="fx-water">
        <canvas ref={canvasRef} aria-hidden="true" className="fx-water-canvas" />
        <div className="wrap fx-horizon-copy">
          <p className="t-data" style={{ color: '#e3c050' }}>
            Open to internships and engineering roles
          </p>
          <h2 id="horizon-heading" className="t-h2 mt-3 max-w-[30ch]">
            {PROFILE.positioning}
          </h2>
        </div>
      </div>
    </section>
  );
}
