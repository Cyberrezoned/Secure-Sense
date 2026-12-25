'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const HOLD_MS = 1200;

/**
 * Hold to confirm: a submit button for actions that are hard to undo. It submits
 * only after being held for a moment, with mouse, touch, or the Space or Enter key.
 * Before the page's JavaScript loads it works as an ordinary submit button.
 */
export function HoldButton({ children, className, onConfirm, doneLabel = 'Stopping…', disabled = false, styled = true }: {
  children: ReactNode;
  className?: string;
  /** Called after the hold. Without it, the button submits its form. */
  onConfirm?: () => void;
  doneLabel?: string;
  disabled?: boolean;
  /** Use the site's primary button look; false keeps only the given className. */
  styled?: boolean;
}) {
  const hint = `hold-hint-${useId().replace(/:/g, '')}`;
  const button = useRef<HTMLButtonElement>(null);
  const frame = useRef(0);
  const progress = useRef(0);
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setReady(true);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const paint = (value: number) => {
    progress.current = value;
    button.current?.style.setProperty('--hold', value.toFixed(3));
  };

  const start = () => {
    if (done) return;
    cancelAnimationFrame(frame.current);
    const from = progress.current;
    const began = performance.now() - from * HOLD_MS;
    const step = (now: number) => {
      const value = Math.min(1, (now - began) / HOLD_MS);
      paint(value);
      if (value < 1) { frame.current = requestAnimationFrame(step); return; }
      setDone(true);
      if (onConfirm) onConfirm();
      else button.current?.form?.requestSubmit();
    };
    frame.current = requestAnimationFrame(step);
  };

  // Letting go early drains the fill back to empty.
  const cancel = () => {
    if (done) return;
    cancelAnimationFrame(frame.current);
    const from = progress.current;
    const began = performance.now();
    const step = (now: number) => {
      const value = Math.max(0, from - (now - began) / 300);
      paint(value);
      if (value > 0) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  return (
    <>
      <button
        ref={button}
        type={onConfirm ? 'button' : 'submit'}
        disabled={disabled}
        data-done={done || undefined}
        aria-describedby={ready ? hint : undefined}
        className={cn(styled && buttonVariants({ size: 'lg' }), 'hold-button', className)}
        // Once the script runs, a plain click no longer submits: the hold does.
        onClick={event => { if (ready && !done) event.preventDefault(); }}
        onPointerDown={event => { if (event.button === 0) start(); }}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onKeyDown={event => { if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) { event.preventDefault(); start(); } }}
        onKeyUp={event => { if (event.key === ' ' || event.key === 'Enter') cancel(); }}
        onBlur={cancel}
      >
        <span className="hold-fill" aria-hidden="true" />
        {done ? doneLabel : children}
      </button>
      {ready ? <p id={hint} className="mt-3 w-full text-sm text-muted-foreground">Press and hold the button to confirm.</p> : null}
    </>
  );
}
