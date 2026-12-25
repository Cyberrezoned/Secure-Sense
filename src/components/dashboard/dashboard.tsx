'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ShieldCheck,
  BookOpen,
  BookOpenCheck,
  BookOpenText,
  ChevronRight,
  CircleUserRound,
  Clock3,
  Clapperboard,
  Compass,
  Cpu,
  FlaskConical,
  House,
  Layers3,
  Moon,
  ClipboardCheck,
  Cloud,
  Code2,
  Database,
  Search,
  PencilLine,
  Sparkles,
  Sun,
  Timer,
  Trophy,
  Truck,
  Volume2,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import type { DashboardData, Lab, Strand } from '@/data/courses';
import { emptyProgress, mergeProgress, useProgress, writeProgress, type DailyAttempt } from '@/lib/learn/progress';
import { Modal } from './modal';
import { LabExperiment } from './lab-experiment';
import { readLocal, saveLocal, tapSound } from './preferences';
import './dashboard.css';

const nav = [
  { name: 'Home', icon: House },
  { name: 'Learn', icon: BookOpen },
  { name: 'Labs', icon: FlaskConical },
  { name: 'Search', icon: Search },
  { name: 'You', icon: CircleUserRound },
] as const;
type Tab = (typeof nav)[number]['name'];
const HOME = '/learn/dashboard';
const productIcons = { 'supply-chain': Truck, cyber: ShieldCheck, studio: Clapperboard } as const;
const subjectIcons = [Cpu, Database, Clapperboard, ShieldCheck, Cloud, Code2];
const labIcons = [ClipboardCheck, BarChart3, PencilLine, ShieldCheck];
type Overlay =
  | { kind: 'tour' | 'challenge' | 'diagrams' }
  | { kind: 'strand'; strand: Strand };

function Reveal({
  children,
  index = 0,
  className = '',
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.32, delay: index * 0.06 }}
    >
      {children}
    </motion.div>
  );
}
function dateKey(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-');
}
/** Import the old device-only record once, before a guest adopts an account. */
function migrateDashboard(labs: Lab[], challenge: DashboardData['challenge']) {
  try {
    if (readLocal('dashboardMigrated') === '1') return;
    const prefix = 'courses.challenge.' + challenge.id + '.';
    const challenges: Record<string, DailyAttempt> = {};
    for (const key of Object.keys(localStorage).filter(key => key.startsWith(prefix))) {
      let answers: unknown;
      try { answers = JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { continue; }
      if (!Array.isArray(answers) || answers.length > challenge.questions.length ||
          !answers.every((n, i) => Number.isInteger(n) && n >= 0 && n < challenge.questions[i].options.length)) continue;
      challenges[challenge.id + '.' + key.slice(prefix.length)] = {
        answers, xp: answers.length === challenge.questions.length ? challenge.reward : 0,
      };
    }
    const recordedXp = Object.values(challenges).reduce((sum, attempt) => sum + attempt.xp, 0);
    const legacy = {
      ...emptyProgress, challenges,
      labs: labs.filter(item => readLocal('lab.' + item.slug) === 'done').map(item => item.slug),
      legacyXp: Math.max(0, (Number(readLocal('earned')) || 0) - recordedXp),
    };
    if (legacy.labs.length || Object.keys(challenges).length || legacy.legacyXp) {
      writeProgress(current => current.owner ? current : mergeProgress(current, legacy));
    }
    saveLocal('dashboardMigrated', '1');
  } catch { /* Browser storage may be disabled. */ }
}
export function Dashboard({ lab, data }: { lab?: Lab; data: DashboardData }) {
  const { catalog, subjects, strands, labs, products, challenge, tour } = data;
  const { name, done, labs: completed, challenges, legacyXp } = useProgress();
  const earned = Object.values(challenges).reduce((sum, attempt) => sum + attempt.xp, legacyXp);
  const firstName = name.trim().split(/\s+/)[0] ?? '';
  const initial = firstName ? firstName.charAt(0).toUpperCase() : <CircleUserRound size={20} aria-hidden="true" />;
  const [tab, setTab] = useState<Tab>(lab ? 'Labs' : 'Home');
  const [subject, setSubject] = useState(catalog[0].subject);
  const [now, setNow] = useState<Date | null>(null);
  const [sound, setSound] = useState(false);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [step, setStep] = useState(0);
  const [query, setQuery] = useState('');
  const { resolvedTheme, setTheme } = useTheme();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    function syncTab() {
      const hash = window.location.hash.slice(1);
      if (hash === 'courseMain') return;
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTab(
        lab
          ? 'Labs'
          : nav.find((item) => item.name.toLowerCase() === hash)?.name ||
              'Home',
      );
    }
    syncTab();
    window.addEventListener('hashchange', syncTab);
    setSound(readLocal('sound') === 'on');
    migrateDashboard(labs, challenge);
    const saved = readLocal('subject');
    if (saved && catalog.some(course => course.subject === saved)) setSubject(saved);
    if (!lab && readLocal('welcome') !== 'shown') {
      setOverlay({ kind: 'tour' });
      saveLocal('welcome', 'shown');
    }
    const tick = () => setNow(new Date());
    tick();
    const interval = window.setInterval(tick, 1000);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('hashchange', syncTab);
    };
  }, [catalog, labs, lab, challenge]);
  const day = now ? dateKey(now) : '';
  const attemptId = challenge.id + '.' + day;
  const answers = challenges[attemptId]?.answers ?? [];
  const course = catalog.find(item => item.subject === subject) ?? catalog[0];
  const featured = course.modules[0].lessons[0];
  const hour = now?.getHours() ?? 18;
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const midnight =
    now && new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const remaining =
    now && midnight
      ? Math.ceil((midnight.getTime() - now.getTime()) / 1000)
      : 0;
  const countdown = [
    Math.floor(remaining / 3600),
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ]
    .map((v) => String(v).padStart(2, '0'))
    .join(':');
  const activeQuestion = challenge.questions[answers.length];
  const close = () => setOverlay(null);
  function answer(index: number) {
    if (!activeQuestion || !day) return;
    writeProgress(current => {
      const saved = current.challenges[attemptId]?.answers ?? [];
      if (saved.length !== answers.length) return current;
      const next = [...saved, index];
      return { ...current, challenges: { ...current.challenges, [attemptId]: {
        answers: next, xp: next.length === challenge.questions.length ? challenge.reward : 0,
      } } };
    });
  }
  function labCards() {
    return (
      <div className="labGrid">
        {labs.map((item, i) => {
          const Icon = labIcons[i] ?? FlaskConical;
          return (
            <Reveal key={item.slug} index={i}>
              <Link className={'labCard tone' + i} href={'/learn/labs/' + item.slug}>
                <span className="labMark">
                  <Icon size={26} strokeWidth={1.65} />
                </span>
                <ArrowUpRight className="cornerArrow" size={16} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            </Reveal>
          );
        })}
      </div>
    );
  }
  function strandCards(all = false) {
    return (
      <div className="strandGrid">
        {strands.filter(item => all || item.featured).map((item, i) => (
          <Reveal key={item.title} index={i}>
            <button
              className="strandCard"
              onClick={() => setOverlay({ kind: 'strand', strand: item })}
            >
              <Image
                src={'/images/courses/' + item.cover + '.webp'}
                alt={item.alt}
                width={640}
                height={340}
              />
              <div>
                <span>{item.lessons.length} lessons</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    );
  }
  function themeToggle() {
    const dark = now !== null && resolvedTheme === 'dark';
    return (
      <button
        className="themeToggle"
        aria-label="Toggle dark theme"
        aria-pressed={dark}
        onClick={() => setTheme(dark ? 'light' : 'dark')}
      >
        {/* Toggle squash: the icon lands with a squash each time the theme flips. */}
        <span key={String(dark)} className="toggle-squash grid place-items-center">{dark ? <Moon size={18} /> : <Sun size={18} />}</span>
      </button>
    );
  }
  const stats = [
    { icon: BookOpenCheck, value: done.length, title: 'Lessons done' },
    { icon: Zap, value: earned, title: 'XP earned' },
    {
      icon: FlaskConical,
      value: completed.length,
      title: 'Labs done',
    },
  ];
  const normalQuery = query.trim().toLowerCase();
  const matches = (title: string, description: string) =>
    (title + ' ' + description).toLowerCase().includes(normalQuery);
  const searchResults = catalog.flatMap(course => [
    { title: course.title, type: 'Course', href: course.href, context: course.description },
    ...course.modules.flatMap(module => module.lessons.map(lesson => ({
      title: lesson.title, type: 'Lesson', href: lesson.href, context: course.subject + ' ' + module.title,
    }))),
  ]).filter(item => matches(item.title, item.context));
  const matchingProducts = products.filter(item => matches(item.name, item.description));
  const matchingLabs = labs.filter((x) =>
    matches(x.title, x.subject + ' ' + x.description),
  );
  return (
    <div
      className="courses"
      onClickCapture={(e) => {
        if (sound && (e.target as Element).closest('button,a,input'))
          tapSound();
      }}
    >
      <a className="skipCourse" href="#courseMain">
        Skip to content
      </a>
      <aside className="courseSide">
        <div className="courseName">
          <span>
            <BookOpenText size={23} />
          </span>
          Courses
        </div>
        <nav aria-label="Course sections">
          {nav.map(({ name, icon: Icon }) => (
            <a
              key={name}
              href={HOME + '#' + name.toLowerCase()}
              className={tab === name ? 'current' : ''}
              aria-current={tab === name ? 'page' : undefined}
            >
              {tab === name &&
                (reduced ? (
                  <span className="tabMarker" />
                ) : (
                  <motion.span
                    layoutId="course-tab"
                    className="tabMarker"
                    transition={{ type: 'spring', stiffness: 410, damping: 34 }}
                  />
                ))}
              <Icon size={19} />
              <span>{name}</span>
            </a>
          ))}
        </nav>
        <a className="sideProfile" href={HOME + '#you'}>
          <span className="avatar">{initial}</span>
          <span>
            <b>{firstName || 'Your profile'}</b>
            <small>On this device</small>
          </span>
          <ChevronRight size={16} />
        </a>
      </aside>
      <div className="courseFrame">
        <header className="courseTop">
          <div>
            <Compass size={18} /> <Link className="inlineLink" href="/">SuleZeen main site</Link> <ChevronRight size={14} />
            <b>{tab}</b>
          </div>
          <div>
            {now && (
              <time>
                {now.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
              </time>
            )}
            {themeToggle()}
            <a href={HOME + '#you'} aria-label="Open your profile" className="avatar">
              {initial}
            </a>
          </div>
        </header>
        <main className="courseMain" id="courseMain" tabIndex={-1}>
          <div className="courseHeading">
            {tab === 'Home' && (
              <p>
                <Sun size={16} />
                {greeting}{firstName ? ', ' + firstName : ''}
              </p>
            )}
            {lab && (
              <a href={HOME + '#labs'} className="inlineLink">
                <ArrowLeft size={16} /> All labs
              </a>
            )}
            <h1>
              {lab
                ? lab.title
                : tab === 'Home'
                  ? subject
                  : tab === 'Learn'
                    ? 'All courses and modules'
                    : tab === 'Labs'
                      ? 'Interactive labs'
                      : tab === 'Search'
                        ? 'Search courses'
                        : 'Your profile'}
            </h1>
          </div>
          {tab === 'Home' && (
            <>
              <div className="subjects" data-glide aria-label="Subjects">
                {subjects.map((name, i) => {
                  const Icon = subjectIcons[i] ?? BookOpen;
                  return (
                    <button
                      key={name}
                      aria-pressed={subject === name}
                      onClick={() => {
                        setSubject(name);
                        saveLocal('subject', name);
                      }}
                    >
                      <Icon size={16} />
                      {name}
                    </button>
                  );
                })}
              </div>
              <div className="featureGrid">
                <Reveal className="feature">
                  <Image
                    src={'/images/courses/' + course.cover + '.webp'}
                    alt={course.alt}
                    fill
                    sizes="(min-width: 768px) 55vw, 100vw"
                    priority
                  />
                  <div className="heroText">
                    <span className="featureLabel">
                      <Sparkles size={15} />
                      First lesson
                    </span>
                    <h2>{featured.title}</h2>
                    <p>{featured.description}</p>
                    <div className="metadata">
                      <span>
                        <Clock3 />
                        {featured.minutes} min read
                      </span>
                      {course.diagrams.length > 0 && (
                        <button className="diagramLink" onClick={() => setOverlay({ kind: 'diagrams' })}>
                          <Layers3 />{course.diagrams.length} {course.diagrams.length === 1 ? 'diagram' : 'diagrams'}
                        </button>
                      )}
                    </div>
                    <Button asChild className="heroAction"><Link href={featured.href}>Start lesson <ArrowRight /></Link></Button>
                  </div>
                </Reveal>
                <Reveal index={1} className="daily">
                  <div className="dailyTop">
                    <span className="sunMark">
                      <Zap size={21} />
                    </span>
                    <span className="xpTag">+{challenge.reward} XP</span>
                  </div>
                  <h2>Daily challenge</h2>
                  <p>
                    {challenge.title} <span aria-hidden="true">·</span>{' '}
                    {challenge.questions.length} questions
                  </p>
                  <div className="progressLabel">
                    <b>Progress</b>
                    <span>
                      {answers.length} / {challenge.questions.length}
                    </span>
                  </div>
                  <div
                    className="bars"
                    aria-label={
                      answers.length +
                      ' of ' +
                      challenge.questions.length +
                      ' answered'
                    }
                  >
                    {challenge.questions.map((q, i) => (
                      <i
                        className={i < answers.length ? 'filled' : ''}
                        key={q.text}
                      />
                    ))}
                  </div>
                  <div className="timer">
                    <Timer size={14} /> Resets in{' '}
                    <b>{now ? countdown : '--:--:--'}</b>
                  </div>
                  <button
                    className="challengeLink"
                    onClick={() => setOverlay({ kind: 'challenge' })}
                  >
                    {!activeQuestion
                      ? 'View result'
                      : answers.length
                        ? 'Continue challenge'
                        : 'Start challenge'}
                    <ArrowRight size={15} />
                  </button>
                </Reveal>
              </div>
              <section aria-labelledby="products-heading">
                <div className="sectionHead">
                  <h2 id="products-heading">SuleZeen products</h2>
                  <Link href="/">About SuleZeen <ArrowRight size={15} /></Link>
                </div>
                <div className="productGrid">
                  {products.map((product, i) => {
                    const Icon = productIcons[product.id as keyof typeof productIcons] ?? Layers3;
                    return (
                      <Reveal key={product.id} index={i} className={'productCard product-' + product.id}>
                        <span className="labMark"><Icon size={24} strokeWidth={1.65} aria-hidden="true" /></span>
                        <h3><Link href={product.href} className="productLink">{product.name}</Link></h3>
                        <p>{product.description}</p>
                        <a className="productExtra" href={product.extra.href}>{product.extra.label}<ArrowUpRight size={14} aria-hidden="true" /></a>
                      </Reveal>
                    );
                  })}
                </div>
              </section>
              <section>
                <div className="sectionHead">
                  <h2>Interactive labs</h2>
                  <a href={HOME + '#labs'}>
                    View labs <ArrowRight size={15} />
                  </a>
                </div>
                {labCards()}
              </section>
              <section>
                <div className="sectionHead">
                  <h2>Modules</h2>
                  <a href={HOME + '#learn'}>All modules <ArrowRight size={15}/></a>
                </div>
                {strandCards()}
              </section>
              <section aria-label="Your progress" className="stats">
                {stats.map(({ icon: Icon, value, title }, i) => (
                  <Reveal className="panel" key={title} index={i}>
                    <Icon />
                    <div>
                      <strong>{value}</strong>
                      <small>{title}</small>
                    </div>
                  </Reveal>
                ))}
              </section>
            </>
          )}
          {tab === 'Learn' && (
            <>
              <section className="panel results">
                {catalog.map(item => (
                  <Link key={item.href} href={item.href}>
                    <BookOpenCheck/><span><small>{item.modules.length} modules</small><b>{item.title}</b></span><ChevronRight/>
                  </Link>
                ))}
              </section>
              <section>
                <div className="sectionHead">
                  <h2>Modules</h2>
                </div>
                {strandCards(true)}
              </section>
            </>
          )}
          {tab === 'Labs' &&
            (lab ? (
              <LabExperiment
                key={lab.slug}
                lab={lab}
                completed={completed.includes(lab.slug)}
                finish={() => {
                  writeProgress(current => ({ ...current, labs: [...new Set([...current.labs, lab.slug])] }));
                }}
              />
            ) : (
              labCards()
            ))}
          {tab === 'Search' && (
            <>
              <label className="courseSearch">
                <Search />
                <input
                  aria-label="Search courses, lessons, labs and products"
                  placeholder="Search courses, lessons, labs and products"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <div className="panel results">
                {matchingProducts.map(item => (
                  <Link href={item.href} key={item.id}>
                    <Layers3 />
                    <span>
                      <small>Product</small>
                      <b>{item.name}</b>
                    </span>
                    <ChevronRight />
                  </Link>
                ))}
                {matchingLabs.map((item) => (
                  <Link href={'/learn/labs/' + item.slug} key={item.slug}>
                    <FlaskConical />
                    <span>
                      <small>Lab</small>
                      <b>{item.title}</b>
                    </span>
                    <ChevronRight />
                  </Link>
                ))}
                {searchResults.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <BookOpen />
                    <span>
                      <small>{item.type}</small>
                      <b>{item.title}</b>
                    </span>
                    <ChevronRight />
                  </Link>
                ))}
                {!searchResults.length && !matchingLabs.length && !matchingProducts.length && (
                  <p>No matches. Try a subject or a shorter search.</p>
                )}
              </div>
            </>
          )}
          {tab === 'You' && (
            <div className="panel settings">
              <Link className="inlineLink" href="/learn/account">Open course account <ArrowRight size={15}/></Link>
              <div>
                <span className="avatar">{initial}</span>
                <b>{firstName || 'No name saved yet'}</b>
              </div>
              <div>
                <Volume2 size={20} />
                <span>Tap sounds</span>
                <button
                  role="switch"
                  aria-checked={sound}
                  aria-label="Tap sounds"
                  onClick={() => {
                    setSound(!sound);
                    saveLocal('sound', sound ? 'off' : 'on');
                    if (!sound) tapSound();
                  }}
                >
                  {sound ? 'On' : 'Off'}
                </button>
              </div>
              <div>
                <Sun size={20} />
                <span>Appearance</span>
                {themeToggle()}
              </div>
              <div>
                <Compass size={20} />
                <span>Welcome tour</span>
                <button
                  onClick={() => {
                    setStep(0);
                    setOverlay({ kind: 'tour' });
                  }}
                >
                  Replay
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
      {overlay?.kind === 'tour' && (
        <Modal title={tour[step][0]} onClose={close} tour>
          <span className="tourIcon">
            <BookOpenText size={25} />
          </span>
          <p>{tour[step][1]}</p>
          <div className="modalActions">
            <span>
              {step + 1} of {tour.length}
            </span>
            <button onClick={close}>Skip</button>
            <Button
              className="action"
              onClick={() =>
                step + 1 === tour.length ? close() : setStep(step + 1)
              }
            >
              {step + 1 === tour.length ? 'Finish' : 'Next'}
              <ArrowRight size={16} />
            </Button>
          </div>
        </Modal>
      )}
      {overlay?.kind === 'diagrams' && (
        <Modal title={featured.title} onClose={close}>
          {course.diagrams.map(diagram => (
            <figure key={diagram.title}>
              <figcaption>{diagram.title}</figcaption>
              <ol className="diagramSteps">
                {diagram.steps.map((label, i) => (
                  <li key={label}>{i > 0 && <ArrowRight size={14} aria-hidden="true" />}{label}</li>
                ))}
              </ol>
            </figure>
          ))}
          <Button asChild className="action"><Link href={featured.href}>Start lesson <ArrowRight /></Link></Button>
        </Modal>
      )}
      {overlay?.kind === 'strand' && (
        <Modal title={overlay.strand.title} onClose={close}>
          <p>{overlay.strand.description}</p>
          <h3>Lessons</h3>
          <ol className="chapters">
            {overlay.strand.lessons.map((item) => (
              <li key={item.href}><Link className="inlineLink" href={item.href}>{item.title}</Link></li>
            ))}
          </ol>
        </Modal>
      )}
      {overlay?.kind === 'challenge' && (
        <Modal title={challenge.title} onClose={close}>
          {activeQuestion ? (
            <>
              <small>
                Question {answers.length + 1} of {challenge.questions.length}
              </small>
              <p>{activeQuestion.text}</p>
              <div className="answers">
                {activeQuestion.options.map((option, i) => (
                  <button key={option} onClick={() => answer(i)}>
                    {option}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <Trophy />
              <p>
                You answered{' '}
                {
                  answers.filter((n, i) => n === challenge.questions[i].answer)
                    .length
                }{' '}
                of {challenge.questions.length} correctly and earned{' '}
                {challenge.reward} XP for finishing.
              </p>
              <Button className="action" onClick={close}>
                Done
              </Button>
            </>
          )}
        </Modal>
      )}
    </div>
  );
}
