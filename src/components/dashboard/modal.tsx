'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export function Modal({
  title,
  onClose,
  children,
  tour = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  tour?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected)
        previous.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      className={'courseModal ' + (tour ? 'tourModal' : '')}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <button
        className="modalClose"
        aria-label="Close dialog"
        onClick={onClose}
      >
        <X size={18} />
      </button>
      <h2 id={id}>{title}</h2>
      {children}
    </dialog>
  );
}
