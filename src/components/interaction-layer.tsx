'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Two page-wide effects driven by data attributes, so server components can opt in without JavaScript of their own:
 * - `data-magnetic`: a call-to-action leans a few pixels toward the mouse.
 * - `data-glide`: in a group of `aria-pressed` buttons, one pill slides to the chosen button.
 */
export function InteractionLayer() {
  const pathname = usePathname();

  // Magnetic buttons: mouse only, and never for visitors who prefer less motion.
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    let current: HTMLElement | null = null;

    const release = () => {
      if (!current) return;
      current.style.removeProperty('translate');
      current.removeAttribute('data-pulling');
      current = null;
    };
    const move = (event: PointerEvent) => {
      if (motion.matches || !fine.matches || event.pointerType !== 'mouse') return release();
      const target = (event.target as Element | null)?.closest<HTMLElement>('[data-magnetic]') ?? null;
      if (target !== current) release();
      if (!target) return;
      current = target;
      const box = target.getBoundingClientRect();
      // At most 6px, so the button never moves far from where the visitor aims.
      const x = ((event.clientX - box.left) / box.width - .5) * 12;
      const y = ((event.clientY - box.top) / box.height - .5) * 8;
      target.setAttribute('data-pulling', '');
      target.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', release);
    window.addEventListener('blur', release);
    return () => {
      release();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', release);
      window.removeEventListener('blur', release);
    };
  }, []);

  // Pill glide: re-run on each page, since groups mount with the page.
  useEffect(() => {
    const groups = [...document.querySelectorAll<HTMLElement>('[data-glide]')];
    if (!groups.length) return;
    const place = (group: HTMLElement) => {
      const chosen = group.querySelector<HTMLElement>(':scope > [aria-pressed="true"]');
      if (!chosen) { group.removeAttribute('data-glide-ready'); return; }
      group.style.setProperty('--pill-x', `${chosen.offsetLeft}px`);
      group.style.setProperty('--pill-y', `${chosen.offsetTop}px`);
      group.style.setProperty('--pill-w', `${chosen.offsetWidth}px`);
      group.style.setProperty('--pill-h', `${chosen.offsetHeight}px`);
      group.setAttribute('data-glide-ready', '');
    };
    const observer = new MutationObserver(records => {
      for (const group of new Set(records.map(record => (record.target as Element).closest<HTMLElement>('[data-glide]')))) {
        if (!group) continue;
        // Animate only real choices, not the first placement or a resize.
        group.setAttribute('data-glide-moving', '');
        place(group);
      }
    });
    const resize = new ResizeObserver(entries => entries.forEach(entry => {
      const group = entry.target as HTMLElement;
      group.removeAttribute('data-glide-moving');
      place(group);
    }));
    groups.forEach(group => {
      place(group);
      observer.observe(group, { subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
      resize.observe(group);
    });
    return () => { observer.disconnect(); resize.disconnect(); };
  }, [pathname]);

  return null;
}
