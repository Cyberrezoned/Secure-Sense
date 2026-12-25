'use client';

import { useEffect, useId, useState } from 'react';
import { useTheme } from 'next-themes';
import { Monitor, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';

import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';

const options = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'system', label: 'System', icon: Monitor },
  { value: 'dark', label: 'Dark', icon: Moon },
] as const;

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const reduced = usePrefersReducedMotion();
  // The header renders two toggles (desktop and phone), so each needs its own marker.
  const markerId = `theme-marker-${useId()}`;

  // The resolved theme is unknown during SSR, so the control renders in a
  // neutral state until hydration rather than guessing and flipping.
  useEffect(() => setMounted(true), []);

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cn('inline-flex items-center gap-0.5 rounded-full border border-hairline bg-secondary/60 p-0.5', className)}
    >
      {options.map(({ value, label, icon: Icon }) => {
        const active = mounted && theme === value;

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(value)}
            className={cn(
              'relative flex h-7 w-7 items-center justify-center rounded-full transition-colors',
              active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {/* Toggle squash: the marker slides to the new choice, squashing as it lands. */}
            {active ? (
              <motion.span
                layoutId={markerId}
                className="absolute inset-0 rounded-full"
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 30 }}
                aria-hidden="true"
              >
                <motion.span
                  key={value}
                  className="block h-full w-full rounded-full bg-card shadow-xs"
                  initial={reduced ? false : { scaleX: 1.45, scaleY: .7 }}
                  animate={{ scaleX: 1, scaleY: 1 }}
                  transition={{ type: 'spring', stiffness: 600, damping: 11 }}
                />
              </motion.span>
            ) : null}
            <Icon className="relative h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
