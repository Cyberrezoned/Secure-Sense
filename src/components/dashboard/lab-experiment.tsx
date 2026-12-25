'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Lab } from '@/data/courses';

export function LabExperiment({ lab, completed, finish }: { lab: Lab; completed: boolean; finish: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const choice = selected === null ? null : lab.options[selected];
  return (
    <article className="experiment panel">
      <p>{lab.description}</p>
      <figure className="labSource">
        <figcaption>Practice record</figcaption>
        <p>{lab.source}</p>
      </figure>
      <fieldset>
        <legend>{lab.prompt}</legend>
        <div className="answers" data-glide>
          {lab.options.map((option, index) => (
            <button key={option.label} aria-pressed={selected === index} onClick={() => setSelected(index)}>{option.label}</button>
          ))}
        </div>
      </fieldset>
      <p role="status">{choice?.feedback}</p>
      <div className="labActions">
        <Button className="action" disabled={completed || !choice?.correct} onClick={finish}>
          {completed ? 'Lab completed' : 'Mark lab complete'}
        </Button>
        <Link className="inlineLink" href={lab.related.href}>{lab.related.label}</Link>
      </div>
    </article>
  );
}
