'use client';

import { type ReactNode, useMemo, useState } from 'react';

const COLS = 6;
const ROWS = 3;

function seeded(n: number) {
  const x = Math.sin(n * 91.7 + 13.3) * 10000;
  return x - Math.floor(x);
}

/** A pane of glass over its children. One click breaks it and the shards fall away. */
export function GlassShatter({ children, label = 'Break the glass' }: { children: ReactNode; label?: string }) {
  const [state, setState] = useState<'whole' | 'broken' | 'gone'>('whole');

  const shards = useMemo(() => {
    const out: { id: number; style: React.CSSProperties }[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const id = r * COLS + c;
        const j = (k: number) => (seeded(id * 7 + k) - 0.5) * 9;
        const x0 = (c / COLS) * 100;
        const x1 = ((c + 1) / COLS) * 100;
        const y0 = (r / ROWS) * 100;
        const y1 = ((r + 1) / ROWS) * 100;
        const poly = `polygon(${x0 + j(1)}% ${y0 + j(2)}%, ${x1 + j(3)}% ${y0 + j(4)}%, ${x1 + j(5)}% ${y1 + j(6)}%, ${x0 + j(7)}% ${y1 + j(8)}%)`;
        const cx = (c + 0.5) / COLS - 0.5;
        const cy = (r + 0.5) / ROWS - 0.5;
        out.push({
          id,
          style: {
            clipPath: poly,
            ['--dx' as string]: `${(cx * 260 + (seeded(id) - 0.5) * 80).toFixed(0)}px`,
            ['--dy' as string]: `${(cy * 120 + 240 + seeded(id + 3) * 260).toFixed(0)}px`,
            ['--rot' as string]: `${((seeded(id + 5) - 0.5) * 70).toFixed(0)}deg`,
            ['--delay' as string]: `${(seeded(id + 9) * 90).toFixed(0)}ms`,
          },
        });
      }
    }
    return out;
  }, []);

  const smash = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off') {
      setState('gone');
      return;
    }
    setState('broken');
    window.setTimeout(() => setState('gone'), 1100);
  };

  return (
    <div className="fx-shatter">
      {children}
      {state !== 'gone' ? (
        <button
          type="button"
          onClick={smash}
          className="fx-pane"
          data-broken={state === 'broken' ? '' : undefined}
          aria-label={`${label} to show the email address`}
        >
          {shards.map((shard) => (
            <span key={shard.id} className="fx-shard" style={shard.style} />
          ))}
          <span className="fx-pane-label">{label}</span>
        </button>
      ) : null}
    </div>
  );
}
