'use client';

import { useId, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/* Saved courses and articles live only in this browser. Nothing is sent to a server.
   Courses are stored by slug; other kinds as `kind:slug`. */
const KEY = 'sulezeen-saved-courses';
const EVENT = 'sulezeen-saved-courses-change';

const read = () => {
  try { return localStorage.getItem(KEY) ?? '[]'; } catch { return '[]'; }
};
const subscribe = (notify: () => void) => {
  window.addEventListener(EVENT, notify);
  window.addEventListener('storage', notify);
  return () => { window.removeEventListener(EVENT, notify); window.removeEventListener('storage', notify); };
};
const parse = (value: string): string[] => {
  try { const list = JSON.parse(value); return Array.isArray(list) ? list.filter(item => typeof item === 'string') : []; } catch { return []; }
};

function useSaved() {
  return parse(useSyncExternalStore(subscribe, read, () => '[]'));
}

function toggle(slug: string) {
  const list = parse(read());
  const next = list.includes(slug) ? list.filter(item => item !== slug) : [...list, slug];
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Storage is blocked: nothing to keep. */ }
  window.dispatchEvent(new Event(EVENT));
}

const HEART = 'M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z';

type Kind = 'course' | 'article';
const storedId = (kind: Kind, slug: string) => (kind === 'course' ? slug : `${kind}:${slug}`);

/** Liquid heart: saves a course or article on this device, and the heart fills like liquid. */
export function SaveCourse({ slug, title, kind = 'course' }: { slug: string; title: string; kind?: Kind }) {
  const id = storedId(kind, slug);
  const saved = useSaved().includes(id);
  const clip = `heart-${useId().replace(/:/g, '')}`;
  const [burst, setBurst] = useState(0);

  return (
    <button
      type="button"
      className="liquid-heart relative z-[3]"
      aria-pressed={saved}
      aria-label={`Save ${title}`}
      title={saved ? 'Saved on this device' : `Save this ${kind}`}
      data-burst={burst || undefined}
      onAnimationEnd={() => setBurst(0)}
      onClick={() => { toggle(id); if (!saved) setBurst(value => value + 1); }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <defs><clipPath id={clip}><path d={HEART} /></clipPath></defs>
        <g clipPath={`url(#${clip})`}>
          <g className="liquid">
            {/* A wide wave that slides sideways, so the surface ripples as it fills. */}
            <path className="wave" fill="#e0523a" d="M0 4 q3 -2 6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 t6 0 V30 H0 z" />
          </g>
        </g>
        <path d={HEART} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/** The courses (or articles) saved on this device, shown only when there are some. */
export function SavedCourses({ courses, kind = 'course', hrefBase = '/learn', heading = 'Your saved courses' }: {
  courses: Array<{ slug: string; title: string }>;
  kind?: Kind;
  hrefBase?: string;
  heading?: string;
}) {
  const saved = useSaved();
  const headingId = `saved-${kind}s`;
  const list = courses.filter(course => saved.includes(storedId(kind, course.slug)));
  if (!list.length) return null;
  return (
    <section className="shell pb-10" aria-labelledby={headingId}>
      <h2 id={headingId} className="font-headline text-2xl font-semibold">{heading}</h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {list.map(course => (
          <li key={course.slug}>
            <Link href={`${hrefBase}/${course.slug}`} className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2 text-sm font-medium hover:bg-secondary">
              {course.title}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
