'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react';
import {
  BarChart3, Brain, Cloud, Code2, Gamepad2, Gem, Medal, Puzzle, Rocket, ShieldCheck, Sparkles, Star, Target, Trophy, Zap,
  type LucideIcon,
} from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import './auth.css';

type Tile = { Icon: LucideIcon; face: string; side: string; x: number; y: number; depth: number; size: number; tilt: number; float: number; wide?: boolean };

// Positions are percentages of the scene; depth sets parallax strength and scale.
// Positions are percentages of the scene, kept to the edges and the gap
// between the text and the card so they never sit on top of words. Depth sets
// parallax strength. Only the three top-edge tiles show on phones.
const tiles: Tile[] = [
  { Icon: Gamepad2, face: '#bdf35c', side: '#7fa83a', x: 55, y: 24, depth: 70, size: 64, tilt: -14, float: 6.5, wide: true },
  { Icon: Trophy, face: '#ffd166', side: '#c79a2e', x: 34, y: 6, depth: 40, size: 48, tilt: 10, float: 7.2 },
  { Icon: Rocket, face: '#ffba98', side: '#c97c5a', x: 88, y: 7, depth: 85, size: 60, tilt: 12, float: 6 },
  { Icon: ShieldCheck, face: '#7fc0ff', side: '#3f7fc0', x: 57, y: 72, depth: 55, size: 56, tilt: 8, float: 7.8, wide: true },
  { Icon: Brain, face: '#d8c8f5', side: '#9a86c4', x: 30, y: 94, depth: 35, size: 46, tilt: -8, float: 6.8, wide: true },
  { Icon: Code2, face: '#bdf35c', side: '#7fa83a', x: 97, y: 50, depth: 60, size: 54, tilt: -10, float: 7.4, wide: true },
  { Icon: Cloud, face: '#9ee6d8', side: '#4fa898', x: 74, y: 95, depth: 45, size: 50, tilt: 14, float: 8.2, wide: true },
  { Icon: Star, face: '#ffd166', side: '#c79a2e', x: 6, y: 6, depth: 25, size: 34, tilt: 18, float: 5.6, wide: true },
  { Icon: Zap, face: '#ffba98', side: '#c97c5a', x: 58, y: 48, depth: 20, size: 34, tilt: -16, float: 5.2, wide: true },
  { Icon: Gem, face: '#d8c8f5', side: '#9a86c4', x: 97, y: 22, depth: 30, size: 36, tilt: 6, float: 6.1, wide: true },
  { Icon: BarChart3, face: '#7fc0ff', side: '#3f7fc0', x: 52, y: 94, depth: 50, size: 40, tilt: 9, float: 7.1, wide: true },
  { Icon: Puzzle, face: '#9ee6d8', side: '#4fa898', x: 10, y: 95, depth: 65, size: 44, tilt: -12, float: 6.4, wide: true },
  { Icon: Medal, face: '#ffd166', side: '#c79a2e', x: 96, y: 86, depth: 30, size: 36, tilt: 10, float: 5.9, wide: true },
  { Icon: Target, face: '#ffba98', side: '#c97c5a', x: 20, y: 5, depth: 15, size: 30, tilt: -6, float: 5.4, wide: true },
  { Icon: Sparkles, face: '#bdf35c', side: '#7fa83a', x: 64, y: 6, depth: 25, size: 32, tilt: 12, float: 6.6 },
];

function FloatingTile({ tile, px, py, still, index }: { tile: Tile; px: MotionValue<number>; py: MotionValue<number>; still: boolean; index: number }) {
  const x = useTransform(px, value => value * tile.depth);
  const y = useTransform(py, value => value * tile.depth);
  const { Icon } = tile;
  return (
    <motion.div
      aria-hidden="true"
      className={`auth-tile-slot ${tile.wide ? 'hidden md:block' : ''}`}
      style={{ left: `${tile.x}%`, top: `${tile.y}%`, x: still ? 0 : x, y: still ? 0 : y }}
      initial={still ? false : { opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: still ? 0 : 0.15 + index * 0.05, type: 'spring', stiffness: 160, damping: 14 }}
    >
      <motion.div
        className="auth-tile"
        style={{ width: tile.size, height: tile.size, '--face': tile.face, '--side': tile.side, '--tilt': `${tile.tilt}deg` } as React.CSSProperties}
        animate={still ? undefined : { y: [0, -14, 0], rotateZ: [tile.tilt, tile.tilt + 8, tile.tilt], rotateY: [-18, 18, -18] }}
        transition={{ duration: tile.float, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Icon strokeWidth={2.2} style={{ width: tile.size * 0.5, height: tile.size * 0.5 }} />
      </motion.div>
    </motion.div>
  );
}

/**
 * The learning account's sign-in scene: colourful game-style icons floating in
 * 3D around a card that tilts towards the pointer. Decoration only; everything
 * meaningful is inside the card.
 */
export function AuthScene({ intro, children }: { intro: ReactNode; children: ReactNode }) {
  const still = usePrefersReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const px = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const py = useSpring(pointerY, { stiffness: 60, damping: 18 });
  // The card tilts only while the pointer is over the background. Over the
  // card it settles flat, so buttons and fields never move under the cursor.
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });
  const card = useRef<HTMLDivElement>(null);

  return (
    <section
      className="auth-scene"
      onPointerMove={event => {
        if (still || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        pointerX.set(x);
        pointerY.set(y);
        const overCard = card.current?.contains(event.target as Node) ?? false;
        tiltX.set(overCard ? 0 : x);
        tiltY.set(overCard ? 0 : y);
      }}
      onPointerLeave={() => { pointerX.set(0); pointerY.set(0); tiltX.set(0); tiltY.set(0); }}
    >
      <div className="auth-glow" aria-hidden="true" />
      {tiles.map((tile, index) => <FloatingTile key={index} tile={tile} px={px} py={py} still={still} index={index} />)}
      <div className="shell relative z-10 grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-16">
        <motion.div initial={still ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {intro}
        </motion.div>
        <div style={{ perspective: 1200 }}>
          <motion.div
            ref={card}
            className="auth-card-frame"
            style={still ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
            initial={still ? false : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', stiffness: 90, damping: 16 }}
          >
            <div className="auth-card">{children}</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
