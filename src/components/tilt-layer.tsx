'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Cards marked with `data-tilt` lean toward the mouse in 3D, with a soft shine
 * that follows the pointer. One listener serves the whole page. Touch screens
 * and visitors who prefer less motion keep the cards flat.
 */
export function TiltLayer() {
  const pathname = usePathname();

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
  // Velocity tilt: while the page scrolls, cards on screen lean back in proportion to the speed,
  // then settle flat. Works with touch scrolling too. Only visible cards are updated.
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Cards and list rows both lean.
    const cards = [...document.querySelectorAll<HTMLElement>('[data-tilt], [data-swing]')];
    if (!cards.length) return;
    const visible = new Set<HTMLElement>();
    const seen = new IntersectionObserver(entries => entries.forEach(entry => {
      const card = entry.target as HTMLElement;
      if (entry.isIntersecting) visible.add(card);
      else { visible.delete(card); card.style.removeProperty('--scroll-tilt'); }
    }));
    cards.forEach(card => seen.observe(card));
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let target = 0;
    let tilt = 0;
    let frame = 0;
    const paint = () => {
      frame = 0;
      tilt += (target - tilt) * .18;
      target *= .86;
      const value = `${tilt.toFixed(2)}deg`;
      visible.forEach(card => card.style.setProperty('--scroll-tilt', value));
      if (Math.abs(tilt) > .05 || Math.abs(target) > .05) frame = requestAnimationFrame(paint);
      else visible.forEach(card => card.style.removeProperty('--scroll-tilt'));
    };
    const scroll = () => {
      const now = performance.now();
      const speed = (window.scrollY - lastY) / Math.max(8, now - lastTime);
      lastY = window.scrollY;
      lastTime = now;
      if (motion.matches) return;
      // Pixels per millisecond to degrees, capped so a fling never flips a card.
      target = Math.max(-8, Math.min(8, speed * 4));
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', scroll);
      cancelAnimationFrame(frame);
      seen.disconnect();
      cards.forEach(card => card.style.removeProperty('--scroll-tilt'));
    };
  }, [pathname]);
  return null;
}
