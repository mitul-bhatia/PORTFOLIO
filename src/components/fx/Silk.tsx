'use client';

import { useEffect, useRef } from 'react';
import { motionAllowed } from './useFx';

/** Slow gold threads drifting across the hero, drawn as layered sine ribbons. */
export function Silk({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const lines = 22;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < lines; i++) {
        const k = i / (lines - 1);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const nx = x / w;
          const y =
            h * (0.28 + 0.5 * k) +
            Math.sin(nx * 3.2 + t * 0.00022 + k * 2.4) * h * 0.11 +
            Math.sin(nx * 7.1 - t * 0.00031 + k * 5.0) * h * 0.035;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.05 + 0.1 * Math.sin(k * Math.PI);
        ctx.strokeStyle = i % 5 === 0 ? `rgba(95, 208, 168, ${alpha + 0.03})` : `rgba(227, 192, 80, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const loop = (t: number) => {
      raf = 0;
      if (visible && motionAllowed()) {
        draw(t);
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    draw(1800);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && motionAllowed()) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('motion:change', () => {
      if (!raf && motionAllowed()) raf = requestAnimationFrame(loop);
    });
    if (motionAllowed()) raf = requestAnimationFrame(loop);
    return () => {
      io.disconnect();
      window.removeEventListener('resize', resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`fx-silk ${className}`} />;
}
