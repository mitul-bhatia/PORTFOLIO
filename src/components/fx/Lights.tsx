'use client';

import { useEffect, useState } from 'react';

const EVENT = 'lights:change';

/** Masthead switch: turns the page dark and leaves a torch that follows the pointer or finger. */
export function LightsToggle({ className = '' }: { className?: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(document.documentElement.dataset.lights === 'off');
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);
  const toggle = () => {
    if (document.documentElement.dataset.lights === 'off') delete document.documentElement.dataset.lights;
    else document.documentElement.dataset.lights = 'off';
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      aria-label="Flashlight mode"
      title={on ? 'Lights on' : 'Flashlight mode'}
      className={`motion-toggle ${className}`}
    >
      <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M9 3h6l-1 5h-4zM10 8v4l-2 3v6h8v-6l-2-3V8" strokeLinejoin="round" />
        {on ? <path d="M12 12v3" strokeLinecap="round" /> : null}
      </svg>
    </button>
  );
}

/** The dark layer itself. It never takes pointer events, so every link still works under it. */
export function Flashlight() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const sync = () => setOn(document.documentElement.dataset.lights === 'off');
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && document.documentElement.dataset.lights === 'off') {
        delete document.documentElement.dataset.lights;
        window.dispatchEvent(new Event(EVENT));
      }
    };
    window.addEventListener(EVENT, sync);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.style.setProperty('--lx', `${window.innerWidth / 2}px`);
    root.style.setProperty('--ly', `${window.innerHeight / 3}px`);
    const move = (x: number, y: number) => {
      root.style.setProperty('--lx', `${x}px`);
      root.style.setProperty('--ly', `${y}px`);
    };
    const onPointer = (event: PointerEvent) => move(event.clientX, event.clientY);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [on]);

  if (!on) return null;
  return <div aria-hidden="true" className="fx-flashlight" />;
}
