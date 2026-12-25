'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';

import type { SearchItem } from '@/lib/search-index';
import { cn } from '@/lib/utils';

function matches(items: SearchItem[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return items
    .map(item => {
      const title = item.title.toLowerCase();
      const text = `${title} ${item.group.toLowerCase()}`;
      if (!words.every(word => text.includes(word))) return null;
      // Titles that start with the query come first, then titles that contain it.
      const score = (title.startsWith(words[0]) ? 0 : 2) + (words.every(word => title.includes(word)) ? 0 : 1);
      return { item, score };
    })
    .filter((entry): entry is { item: SearchItem; score: number } => entry !== null)
    .sort((a, b) => a.score - b.score)
    .slice(0, 7)
    .map(entry => entry.item);
}

/**
 * Search expand: a search icon that grows into a search box. `alwaysOpen` shows
 * the box at full width, for the phone menu.
 */
export function SearchExpand({ items, alwaysOpen = false, onNavigate }: { items: SearchItem[]; alwaysOpen?: boolean; onNavigate?: () => void }) {
  const router = useRouter();
  const [open, setOpen] = useState(alwaysOpen);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  const results = useMemo(() => matches(items, query), [items, query]);
  const expanded = open || alwaysOpen;

  const close = () => {
    setQuery('');
    setActive(0);
    if (!alwaysOpen) setOpen(false);
  };
  const go = (item: SearchItem) => {
    close();
    onNavigate?.();
    router.push(item.href);
  };

  // A click anywhere else closes it.
  useEffect(() => {
    if (!expanded || alwaysOpen) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) close(); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  });

  return (
    // In the header the box keeps a 36px slot and grows leftward over the menu, so nothing else moves.
    <div ref={root} role="search" className={cn('relative', alwaysOpen ? 'w-full' : 'h-9 w-9')}>
      <div
        className={cn(
          'flex h-9 items-center overflow-hidden rounded-full border border-hairline transition-[width,background-color,box-shadow] duration-500 ease-[cubic-bezier(.2,.9,.25,1.15)] motion-reduce:transition-none',
          alwaysOpen ? 'w-full bg-secondary/60' : cn('absolute right-0 top-0 z-50', expanded ? 'w-72 bg-card shadow-lg' : 'w-9 bg-secondary/60')
        )}
      >
        <button
          type="button"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground"
          aria-label={expanded ? 'Search' : 'Open search'}
          aria-expanded={alwaysOpen ? undefined : expanded}
          onClick={() => { if (expanded) input.current?.focus(); else { setOpen(true); requestAnimationFrame(() => input.current?.focus()); } }}
        >
          <Search className="h-4 w-4" aria-hidden="true" />
        </button>
        <input
          ref={input}
          type="search"
          value={query}
          tabIndex={expanded ? 0 : -1}
          aria-hidden={!expanded || undefined}
          onChange={event => { setQuery(event.target.value); setActive(0); }}
          onKeyDown={event => {
            if (event.key === 'Escape') { close(); return; }
            if (!results.length) return;
            if (event.key === 'ArrowDown') { event.preventDefault(); setActive(value => (value + 1) % results.length); }
            if (event.key === 'ArrowUp') { event.preventDefault(); setActive(value => (value - 1 + results.length) % results.length); }
            if (event.key === 'Enter') { event.preventDefault(); go(results[active]); }
          }}
          placeholder="Search courses, services, pages"
          aria-label="Search the site"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls={`${id}-results`}
          aria-activedescendant={results.length ? `${id}-${active}` : undefined}
          aria-autocomplete="list"
          className="h-full min-w-0 flex-1 bg-transparent pr-2 text-sm outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        />
        {expanded && query ? (
          <button type="button" className="mr-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground" aria-label="Clear search" onClick={() => { setQuery(''); input.current?.focus(); }}>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <ul
        id={`${id}-results`}
        role="listbox"
        aria-label="Search results"
        className={cn(
          'z-50 overflow-hidden rounded-xl border border-hairline bg-card shadow-lg',
          alwaysOpen ? 'mt-2' : 'absolute right-0 top-11 w-80',
          results.length ? '' : 'hidden'
        )}
      >
        {results.map((item, index) => (
          <li
            key={item.href}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === active}
            onPointerEnter={() => setActive(index)}
            onPointerDown={event => { event.preventDefault(); go(item); }}
            className={cn('cursor-pointer px-4 py-2.5', index === active && 'bg-secondary')}
          >
            <span className="block text-sm font-medium text-foreground">{item.title}</span>
            <span className="block text-xs text-muted-foreground">{item.group}</span>
          </li>
        ))}
      </ul>
      <p className="sr-only" aria-live="polite">{query ? `${results.length} results` : ''}</p>
    </div>
  );
}
