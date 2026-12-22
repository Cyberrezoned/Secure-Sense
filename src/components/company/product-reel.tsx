'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowRight, BookOpen, Check, Clapperboard, FileText, Film, Images, MapPin, Pause, Play, Radar, ShieldCheck, Truck } from 'lucide-react';

import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

/**
 * A short, video-like reel of the three SuleZeen products.
 *
 * Every scene is drawn from one clock (0 to 1), so pausing freezes the frame
 * like a video and visitors who ask for reduced motion see each scene's last
 * frame. The reel only runs while it is on screen.
 */
const SCENE_MS = 7000;

type SceneProps = { t: MotionValue<number> };

const scenes = [
  {
    id: 'supply',
    name: 'SuleZeen Logistics',
    line: 'Dispatch vehicles, track produce in transit and confirm handover with the buyer.',
    href: '/logistics',
    cta: 'Explore SuleZeen Logistics',
    Scene: SupplyScene,
  },
  {
    id: 'cyber',
    name: 'ZeenTheCyber',
    line: 'Penetration testing, compliance readiness, detection and response, and security engineering, with free research and tools.',
    href: '/cybersecurity',
    cta: 'Explore ZeenTheCyber',
    Scene: CyberScene,
  },
  {
    id: 'studio',
    name: 'SuleZeen Academy',
    line: 'Tech training, creator education and free online courses.',
    href: '/academy',
    cta: 'Explore SuleZeen Academy',
    Scene: StudioScene,
  },
] as const;

/** Fades and lifts its children in as the clock passes `at`. */
function Appear({ t, at, children, className, style }: { t: MotionValue<number>; at: number; children: ReactNode; className?: string; style?: CSSProperties }) {
  const opacity = useTransform(t, [at, at + 0.07], [0, 1]);
  const y = useTransform(t, [at, at + 0.07], [14, 0]);
  return <motion.div className={className} style={{ ...style, opacity, y }}>{children}</motion.div>;
}

/** Places a child by its centre at a percentage of the stage. */
function At({ x, y, children, className = '' }: { x: number; y: number; children: ReactNode; className?: string }) {
  return <div className={`absolute -translate-x-1/2 -translate-y-1/2 ${className}`} style={{ left: `${x}%`, top: `${y}%` }}>{children}</div>;
}

const ROUTE = 'M78 26 C 64 30, 46 58, 22 70';

function SupplyScene({ t }: SceneProps) {
  const route = useTransform(t, [0.12, 0.62], [0, 1]);
  const path = useRef<SVGPathElement>(null);
  const left = useMotionValue('78%');
  const top = useMotionValue('26%');
  // The route runs steadily right to left, so clipping everything left of the
  // truck reveals exactly the distance it has covered.
  const reveal = useMotionValue(78);
  const place = (progress: number) => {
    const line = path.current;
    if (!line) return;
    const point = line.getPointAtLength(line.getTotalLength() * progress);
    left.set(`${point.x}%`);
    top.set(`${point.y}%`);
    reveal.set(point.x);
  };
  const revealWidth = useTransform(reveal, x => 100 - x);
  useMotionValueEvent(route, 'change', place);
  useLayoutEffect(() => place(route.get()));

  return (
    <div className="absolute inset-0 bg-[#f2f5e9] text-[#0c2a22]" style={{ backgroundImage: 'radial-gradient(#0c504022 1px, transparent 1px)', backgroundSize: '22px 22px' }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={ROUTE} fill="none" stroke="#0c504033" strokeWidth="2" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
        <defs>
          <clipPath id="reel-route-travelled">
            <motion.rect y="0" height="100" x={reveal} width={revealWidth} />
          </clipPath>
        </defs>
        <path ref={path} d={ROUTE} fill="none" stroke="#0C5040" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" clipPath="url(#reel-route-travelled)" />
      </svg>
      <Appear t={t} at={0} className="absolute left-[5%] top-[6%] font-code text-[0.625rem] uppercase tracking-widest text-[#0C5040] sm:text-xs">Nasarawa to Lagos / Maize pilot route</Appear>
      <At x={78} y={26}><MapPin className="h-6 w-6 fill-[#c4e86b] text-[#0C5040]" aria-hidden="true" /></At>
      <At x={78} y={34}><span className="text-xs font-bold sm:text-sm">Nasarawa</span></At>
      <At x={22} y={70}><MapPin className="h-6 w-6 fill-[#c4e86b] text-[#0C5040]" aria-hidden="true" /></At>
      <At x={22} y={62}><span className="text-xs font-bold sm:text-sm">Lagos</span></At>
      <motion.div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left, top }}>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0C5040] text-white shadow-lg ring-4 ring-[#c4e86b]/60 sm:h-11 sm:w-11"><Truck className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" /></span>
      </motion.div>
      <At x={70} y={12} className="w-max">
        <Appear t={t} at={0.06} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold shadow-md sm:text-sm">1 / Vehicle dispatched</Appear>
      </At>
      <At x={58} y={50} className="w-max">
        <Appear t={t} at={0.3} className="rounded-full bg-[#0C5040] px-3 py-1.5 text-xs font-bold text-white shadow-md sm:text-sm">2 / Tracked in transit</Appear>
      </At>
      <div className="absolute bottom-[6%] right-[5%] w-[min(19rem,62%)]">
        <Appear t={t} at={0.66} className="rounded-lg border-2 border-[#0C5040] bg-white p-3 shadow-xl sm:p-4">
          <p className="flex items-center gap-2 text-sm font-bold sm:text-base"><span className="grid h-6 w-6 place-items-center rounded-full bg-[#c4e86b]"><Check className="h-4 w-4" aria-hidden="true" /></span>3 / Handover confirmed</p>
          <p className="mt-1.5 text-xs leading-5 text-[#0c2a22]/75 sm:text-sm">The buyer checks the count and signs for the delivery.</p>
        </Appear>
      </div>
    </div>
  );
}

const cyberRows = [
  { icon: Radar, title: 'Vulnerability intelligence', note: 'Live advisories, ranked by severity', at: 0.14 },
  { icon: FileText, title: 'Research and explainers', note: 'Practical write-ups in plain language', at: 0.3 },
  { icon: ShieldCheck, title: 'Security services', note: 'Testing, detection and response', at: 0.46 },
];

function CyberScene({ t }: SceneProps) {
  const scan = useTransform(t, [0, 0.9], ['0%', '100%']);
  const pulse = useTransform(t, value => (value * 3) % 1);
  const ringScale = useTransform(pulse, [0, 1], [1, 1.9]);
  const ringOpacity = useTransform(pulse, [0, 1], [0.55, 0]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#071426] text-[#edf5ff]" style={{ backgroundImage: 'linear-gradient(#26415f55 1px, transparent 1px), linear-gradient(90deg, #26415f55 1px, transparent 1px)', backgroundSize: '36px 36px' }}>
      <motion.div aria-hidden="true" className="absolute inset-x-0 h-16 -translate-y-1/2 bg-gradient-to-b from-transparent via-[#008cff33] to-transparent" style={{ top: scan }} />
      <Appear t={t} at={0} className="absolute left-[5%] top-[6%] font-code text-[0.625rem] uppercase tracking-widest text-[#7fc0ff] sm:text-xs">ZeenTheCyber / Cybersecurity services</Appear>
      <div className="absolute inset-x-[5%] bottom-[6%] top-[16%] flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
        <div className="relative grid shrink-0 place-items-center">
          <motion.span aria-hidden="true" className="absolute h-24 w-24 rounded-full border-2 border-[#008cff] sm:h-36 sm:w-36" style={{ scale: ringScale, opacity: ringOpacity }} />
          <span className="grid h-24 w-24 place-items-center rounded-full bg-[#0d2038] ring-2 ring-[#008cff] sm:h-36 sm:w-36"><ShieldCheck className="h-12 w-12 text-[#008cff] sm:h-16 sm:w-16" strokeWidth={1.5} aria-hidden="true" /></span>
        </div>
        <ul className="w-full max-w-sm space-y-2.5 sm:space-y-3">
          {cyberRows.map(({ icon: Icon, title, note, at }) => (
            <li key={title}>
              <Appear t={t} at={at} className="flex items-center gap-3 rounded-md border border-[#26415f] bg-[#0d2038]/90 p-2.5 sm:p-3.5">
                <Icon className="h-5 w-5 shrink-0 text-[#008cff]" aria-hidden="true" />
                <span><span className="block text-sm font-semibold sm:text-base">{title}</span><span className="block text-xs text-[#a8bbd2]">{note}</span></span>
              </Appear>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const formats = [
  { icon: Film, label: 'YouTube video', x: 20, y: 28, tone: 'bg-[#ffba98]', at: 0.18 },
  { icon: Clapperboard, label: 'Short clip', x: 80, y: 28, tone: 'bg-[#d8c8f5]', at: 0.27 },
  { icon: Images, label: 'Carousel', x: 20, y: 66, tone: 'bg-[#f4f3eb]', at: 0.36 },
  { icon: FileText, label: 'Website article', x: 80, y: 66, tone: 'bg-[#bdf35c]', at: 0.45 },
];

function Connector({ t, x, y, at }: { t: MotionValue<number>; x: number; y: number; at: number }) {
  // Grow each line from the idea card out to its format.
  const x2 = useTransform(t, [at - 0.06, at + 0.02], [50, x]);
  const y2 = useTransform(t, [at - 0.06, at + 0.02], [47, y]);
  return <motion.line x1="50" y1="47" x2={x2} y2={y2} stroke="#bdf35c" strokeOpacity="0.6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
}

function StudioScene({ t }: SceneProps) {
  return (
    <div className="absolute inset-0 bg-[#192820] text-[#192820]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {formats.map(item => <Connector key={item.label} t={t} x={item.x} y={item.y} at={item.at} />)}
      </svg>
      <Appear t={t} at={0} className="absolute left-[5%] top-[6%] font-code text-[0.625rem] uppercase tracking-widest text-[#bdf35c] sm:text-xs">SuleZeen Academy / One idea, many formats</Appear>
      <At x={50} y={47}>
        <Appear t={t} at={0.03} className="w-[min(15rem,46vw)] rounded-lg bg-[#bdf35c] p-3 text-center shadow-2xl sm:p-5">
          <p className="text-[0.625rem] font-bold uppercase tracking-widest sm:text-xs">One idea</p>
          <p className="mt-1 text-sm font-bold leading-snug sm:text-lg">A cybersecurity awareness topic</p>
        </Appear>
      </At>
      {formats.map(({ icon: Icon, label, x, y, tone, at }) => (
        <At key={label} x={x} y={y} className="w-max">
          <Appear t={t} at={at} className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-bold shadow-lg sm:px-3.5 sm:text-sm ${tone}`}><Icon className="h-4 w-4" aria-hidden="true" />{label}</Appear>
        </At>
      ))}
      <div className="absolute inset-x-[5%] bottom-[6%]">
        <Appear t={t} at={0.62} className="flex items-start gap-2.5 rounded-md border border-[#bdf35c]/40 bg-[#24382c] p-3 text-[#eff4ec] sm:items-center">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#bdf35c] sm:mt-0" aria-hidden="true" />
          <p className="text-xs leading-5 sm:text-sm"><b>Free courses:</b> Introduction to AI, Data Science and Analytics with AI, and AI for Content Creation.</p>
        </Appear>
      </div>
    </div>
  );
}

export function ProductReel() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.35 });
  // Start on a finished frame: that is what the server renders and what
  // reduced-motion visitors keep.
  const time = useMotionValue(1);
  const switching = useRef(false);
  const running = !reduced && !paused && inView;

  useLayoutEffect(() => {
    time.set(reduced ? 1 : 0);
    switching.current = false;
  }, [index, reduced, time]);

  useAnimationFrame((_, delta) => {
    if (!running || switching.current) return;
    const next = time.get() + Math.min(delta, 100) / SCENE_MS;
    if (next < 1) return time.set(next);
    time.set(1);
    switching.current = true;
    setIndex(current => (current + 1) % scenes.length);
  });

  const scene = scenes[index];
  const { Scene } = scene;

  return (
    <section className="shell pb-14 lg:pb-20" aria-labelledby="product-reel-heading">
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-foreground/20 pt-4">
        <p className="section-index">Our businesses</p>
        <p className="font-code text-[0.625rem] uppercase tracking-widest text-muted-foreground">Logistics / Cybersecurity / Academy</p>
      </div>
      <h2 id="product-reel-heading" className="mt-6 max-w-3xl text-3xl font-medium leading-tight sm:text-4xl">See what we build.</h2>

      <div ref={stage} className="relative mt-8 aspect-[4/5] overflow-hidden rounded-lg border border-hairline shadow-sm sm:aspect-[16/9]" aria-hidden="true">
        <motion.div key={scene.id} className="absolute inset-0" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
          <Scene t={time} />
        </motion.div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
        <div className="grid grid-cols-3 gap-2" role="group" aria-label="Choose a product">
          {scenes.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === index}
              onClick={() => { setPaused(false); if (i === index) time.set(reduced ? 1 : 0); else setIndex(i); }}
              className="group min-h-11 text-left"
            >
              <span className="block h-1 overflow-hidden rounded-full bg-foreground/15">
                <motion.span
                  className="block h-full origin-left bg-primary"
                  style={{ scaleX: i === index ? time : i < index ? 1 : 0 }}
                />
              </span>
              <span className={`mt-2 block text-xs font-semibold sm:text-sm ${i === index ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}>{item.name}</span>
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused(value => !value)}
            className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-md border border-hairline px-3 text-sm font-medium hover:bg-muted sm:justify-self-end"
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
            {paused ? 'Play' : 'Pause'}<span className="sr-only"> product reel</span>
          </button>
        )}
      </div>

      <div className="mt-6 max-w-2xl">
        <h3 className="text-xl font-bold">{scene.name}</h3>
        <p className="mt-2 leading-7 text-muted-foreground">{scene.line}</p>
        <Link href={scene.href} className="text-link mt-4">{scene.cta}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
