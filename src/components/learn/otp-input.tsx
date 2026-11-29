'use client';

import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';

const LENGTH = 6;

/**
 * Six boxes for a one-time code. Typing moves forward, Backspace moves back,
 * and pasting or phone autofill ("one-time-code") fills every box at once.
 */
export function OtpInput({ value, onChange, disabled, labelledBy }: { value: string; onChange: (code: string) => void; disabled?: boolean; labelledBy: string }) {
  const boxes = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length: LENGTH }, (_, i) => value[i] ?? '');

  function setFrom(index: number, text: string) {
    const clean = text.replace(/\D/g, '');
    if (!clean) return;
    const next = (value.slice(0, index) + clean).slice(0, LENGTH);
    onChange(next);
    boxes.current[Math.min(next.length, LENGTH - 1)]?.focus();
  }

  function onKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace') {
      event.preventDefault();
      const target = digits[index] ? index : Math.max(0, index - 1);
      onChange(value.slice(0, target));
      boxes.current[target]?.focus();
    } else if (event.key === 'ArrowLeft') {
      boxes.current[Math.max(0, index - 1)]?.focus();
    } else if (event.key === 'ArrowRight') {
      boxes.current[Math.min(LENGTH - 1, index + 1)]?.focus();
    }
  }

  return (
    <div className="flex gap-2 sm:gap-3" role="group" aria-labelledby={labelledBy}>
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={element => { boxes.current[index] = element; }}
          value={digit}
          disabled={disabled}
          inputMode="numeric"
          placeholder=" "
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          maxLength={LENGTH}
          aria-label={`Digit ${index + 1} of ${LENGTH}`}
          onChange={event => setFrom(Math.min(index, value.length), event.target.value)}
          onKeyDown={event => onKeyDown(index, event)}
          onPaste={(event: ClipboardEvent<HTMLInputElement>) => { event.preventDefault(); setFrom(0, event.clipboardData.getData('text')); }}
          onFocus={event => event.target.select()}
          className="otp-box"
        />
      ))}
    </div>
  );
}
