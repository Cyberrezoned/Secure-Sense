'use client';

import { useEffect } from 'react';

/**
 * Cards marked with `data-tilt` lean toward the mouse in 3D, with a soft shine
 * that follows the pointer. One listener serves the whole page. Touch screens
 * and visitors who prefer less motion keep the cards flat.
 */
export function TiltLayer() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    let current: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const reset = (card: HTMLElement) => {
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
      card.removeAttribute('data-tilting');
    };
    const paint = () => {
      frame = 0;
      if (!last || !current) return;
      const box = current.getBoundingClientRect();
      const x = (last.clientX - box.left) / box.width;
      const y = (last.clientY - box.top) / box.height;
      // Bigger cards lean less, so a wide card does not swing too far.
      const strength = Math.max(3, Math.min(9, 2600 / Math.max(box.width, box.height)));
      current.style.setProperty('--tilt-x', `${((.5 - y) * strength).toFixed(2)}deg`);
      current.style.setProperty('--tilt-y', `${((x - .5) * strength).toFixed(2)}deg`);
      current.style.setProperty('--shine-x', `${(x * 100).toFixed(1)}%`);
      current.style.setProperty('--shine-y', `${(y * 100).toFixed(1)}%`);
      current.setAttribute('data-tilting', '');
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || motion.matches || !fine.matches) return;
      const card = (event.target as Element | null)?.closest<HTMLElement>('[data-tilt]') ?? null;
      if (card !== current) {
        if (current) reset(current);
        current = card;
      }
      if (!current) return;
      last = event;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => { if (current) reset(current); current = null; };
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      if (current) reset(current);
    };
  }, []);
  return null;
}
