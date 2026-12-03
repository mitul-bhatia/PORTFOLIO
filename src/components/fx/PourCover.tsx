'use client';

import { useScrollProgress } from './useFx';

/**
 * A sheet of paper that drains upward as the band scrolls in, so the colour looks poured into the section.
 * Before script runs the cover is out of the way, so nothing is ever hidden without JS.
 */
export function PourCover() {
  const ref = useScrollProgress<HTMLDivElement>(0.95, 0.35);
  return (
    <div ref={ref} aria-hidden="true" className="fx-pour">
      <div className="fx-pour-sheet" />
      <svg className="fx-pour-edge" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0 0H1200V40C1100 100 1000 20 900 70C800 120 700 30 600 70C500 110 400 20 300 70C200 120 100 40 0 90Z" />
      </svg>
    </div>
  );
}
