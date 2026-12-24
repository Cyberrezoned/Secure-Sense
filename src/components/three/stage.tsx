'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { CyberText } from '@/components/cybersecurity/cyber-logo';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { hslFromTriplet } from './kit';
import type { SceneBuilder } from './types';
import styles from './stage.module.css';

const scenes = {
  businesses: () => import('./business-scene'),
  shield: () => import('./shield-scene'),
  route: () => import('./route-scene'),
  desk: () => import('./desk-scene'),
  books: () => import('./books-scene'),
  group: () => import('./group-scene'),
  mail: () => import('./mail-scene'),
  scanner: () => import('./scanner-scene'),
  lost: () => import('./lost-scene'),
  'icon-truck': () => import('./icon-scene').then(module => ({ build: () => module.build('truck') })),
  'icon-shield': () => import('./icon-scene').then(module => ({ build: () => module.build('shield') })),
  'icon-screen': () => import('./icon-scene').then(module => ({ build: () => module.build('screen') })),
  'icon-lock': () => import('./icon-scene').then(module => ({ build: () => module.build('lock') })),
  'icon-magnifier': () => import('./icon-scene').then(module => ({ build: () => module.build('magnifier') })),
  'icon-maize': () => import('./icon-scene').then(module => ({ build: () => module.build('maize') })),
  'icon-pin': () => import('./icon-scene').then(module => ({ build: () => module.build('pin') })),
  'icon-coins': () => import('./icon-scene').then(module => ({ build: () => module.build('coins') })),
  'icon-cap': () => import('./icon-scene').then(module => ({ build: () => module.build('cap') })),
  'icon-robot': () => import('./icon-scene').then(module => ({ build: () => module.build('robot') })),
  'icon-chart': () => import('./icon-scene').then(module => ({ build: () => module.build('chart') })),
  'icon-camera': () => import('./icon-scene').then(module => ({ build: () => module.build('camera') })),
  'icon-cloud': () => import('./icon-scene').then(module => ({ build: () => module.build('cloud') })),
  'icon-laptop': () => import('./icon-scene').then(module => ({ build: () => module.build('laptop') })),
  'icon-rocket': () => import('./icon-scene').then(module => ({ build: () => module.build('rocket') })),
  'icon-globe': () => import('./icon-scene').then(module => ({ build: () => module.build('globe') })),
  'icon-chat': () => import('./icon-scene').then(module => ({ build: () => module.build('chat') })),
  'icon-envelope': () => import('./icon-scene').then(module => ({ build: () => module.build('envelope') })),
  'icon-video': () => import('./icon-scene').then(module => ({ build: () => module.build('video') })),
  'icon-phone': () => import('./icon-scene').then(module => ({ build: () => module.build('phone') })),
  'icon-clipboard': () => import('./icon-scene').then(module => ({ build: () => module.build('clipboard') })),
  'icon-document': () => import('./icon-scene').then(module => ({ build: () => module.build('document') })),
  'icon-megaphone': () => import('./icon-scene').then(module => ({ build: () => module.build('megaphone') })),
  'icon-trophy': () => import('./icon-scene').then(module => ({ build: () => module.build('trophy') })),
  'icon-bulb': () => import('./icon-scene').then(module => ({ build: () => module.build('bulb') })),
  'icon-key': () => import('./icon-scene').then(module => ({ build: () => module.build('key') })),
} satisfies Record<string, () => Promise<{ build: SceneBuilder }>>;

export type SceneName = keyof typeof scenes;

type Label = { text: string; href: string };

/**
 * A decorative WebGL scene. The page is complete without it: Three.js loads
 * after the stage nears the viewport, the box keeps its size either way, and a
 * browser without WebGL shows an empty stage with the labels as plain links.
 */
export function Stage({ scene, className, labels = [] }: { scene: SceneName; className?: string; labels?: Label[] }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const still = reduced || paused;
  const stillRef = useRef(still);
  const wake = useRef<() => void>(() => {});

  useEffect(() => { stillRef.current = still; wake.current(); }, [still]);

  useEffect(() => {
    const host = root.current;
    const surface = canvas.current;
    if (!host || !surface) return;
    let stopped = false;
    let cleanup = () => {};

    const start = async () => {
      const [three, { build }] = await Promise.all([import('three'), scenes[scene]()]);
      if (stopped) return;
      let renderer: InstanceType<typeof three.WebGLRenderer>;
      try {
        renderer = new three.WebGLRenderer({ canvas: surface, alpha: true, antialias: true, powerPreference: 'low-power' });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = three.PCFShadowMap;
      const world = build();
      const tags = [...host.querySelectorAll<HTMLElement>('[data-tag]')];
      const point = new three.Vector3();
      const pointer = { x: 0, y: 0 };
      let frame = 0;
      let visible = false;
      let last = 0;
      // Clock time in seconds. It only advances while the scene is playing.
      let time = stillRef.current ? world.stillAt : 0;

      const draw = (delta: number) => {
        world.update(time, delta, pointer);
        renderer.render(world.scene, world.camera);
        tags.forEach((tag, index) => {
          const anchor = world.anchors[index];
          if (!anchor) return;
          point.copy(anchor).project(world.camera);
          const half = tag.offsetWidth / 2 + 4;
          const x = Math.min(Math.max((point.x + 1) / 2 * host.clientWidth, half), host.clientWidth - half);
          tag.style.transform = `translate(${x}px, ${(1 - point.y) / 2 * surface.clientHeight}px) translate(-50%, -100%)`;
        });
      };
      const tick = (now: number) => {
        const delta = Math.min((now - last) / 1000, 0.05);
        last = now;
        time += delta;
        draw(delta);
        frame = requestAnimationFrame(tick);
      };
      const sync = () => {
        cancelAnimationFrame(frame);
        if (!visible || document.hidden) return;
        if (stillRef.current) {
          time = Math.max(time, world.stillAt);
          draw(0);
          return;
        }
        last = performance.now();
        frame = requestAnimationFrame(tick);
      };
      const resize = () => {
        const { clientWidth: width, clientHeight: height } = surface;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        world.resize(width, height);
        draw(0);
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const box = host.getBoundingClientRect();
        pointer.x = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
        pointer.y = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1));
      };
      const leave = () => { pointer.x = 0; pointer.y = 0; };
      const theme = () => {
        world.setTheme(document.documentElement.classList.contains('dark'), hslFromTriplet(getComputedStyle(host).getPropertyValue('--primary')));
        draw(0);
      };
      // A tap makes the scene react. It is a bonus: nothing depends on it.
      const poke = (event: PointerEvent) => {
        if (stillRef.current || !world.poke || (event.target as HTMLElement).closest('a, button')) return;
        world.poke(time);
      };
      const lost = (event: Event) => { event.preventDefault(); cancelAnimationFrame(frame); };

      const inView = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
      const sizes = new ResizeObserver(resize);
      const themes = new MutationObserver(theme);
      resize();
      theme();
      inView.observe(host);
      sizes.observe(surface);
      themes.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      document.addEventListener('visibilitychange', sync);
      host.addEventListener('pointermove', move);
      host.addEventListener('pointerleave', leave);
      host.addEventListener('pointerdown', poke);
      surface.addEventListener('webglcontextlost', lost);
      surface.addEventListener('webglcontextrestored', sync);
      wake.current = sync;
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(frame);
        inView.disconnect(); sizes.disconnect(); themes.disconnect();
        document.removeEventListener('visibilitychange', sync);
        host.removeEventListener('pointermove', move);
        host.removeEventListener('pointerleave', leave);
        host.removeEventListener('pointerdown', poke);
        surface.removeEventListener('webglcontextlost', lost);
        surface.removeEventListener('webglcontextrestored', sync);
        wake.current = () => {};
        world.scene.traverse(item => {
          if (!(item instanceof three.Mesh)) return;
          item.geometry.dispose();
          (Array.isArray(item.material) ? item.material : [item.material]).forEach(material => material.dispose());
        });
        renderer.dispose();
      };
    };

    // Wait until the stage is close and the browser is idle, so text always paints first.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      const run = () => { start().catch(() => { /* The page works without the scene. */ }); };
      if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 1500 });
      else setTimeout(run, 200);
    }, { rootMargin: '200px' });
    near.observe(host);
    return () => { stopped = true; near.disconnect(); cleanup(); };
  }, [scene]);

  return (
    <div ref={root} className={`${styles.stage} ${className ?? ''}`} data-ready={ready || undefined} data-scene={scene}>
      <canvas ref={canvas} aria-hidden="true" />
      {labels.map(label => <Link key={label.href} href={label.href} data-tag className={styles.tag}><CyberText>{label.text}</CyberText></Link>)}
      {ready && !reduced && <button type="button" className={styles.toggle} onClick={() => setPaused(value => !value)} aria-label={paused ? 'Play animation' : 'Pause animation'}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>}
    </div>
  );
}
