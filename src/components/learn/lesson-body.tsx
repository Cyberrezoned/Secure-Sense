import type { ReactNode } from 'react';

/** Renders the small lesson markup described in `lib/learn/types.ts`. */
export function LessonBody({ body }: { body: string }) {
  const blocks: ReactNode[] = [];
  const lines = body.split('\n');
  let index = 0;

  const collect = (marker: RegExp) => {
    const items: string[] = [];
    while (index < lines.length && marker.test(lines[index])) items.push(lines[index++].replace(marker, ''));
    return items;
  };

  while (index < lines.length) {
    const line = lines[index];
    const key = index;
    if (!line.trim()) {
      index++;
    } else if (line.startsWith('~~~')) {
      const code: string[] = [];
      index++;
      while (index < lines.length && !lines[index].startsWith('~~~')) code.push(lines[index++]);
      index++;
      blocks.push(<pre key={key} tabIndex={0} aria-label="Code" className="mt-5 overflow-x-auto border border-hairline bg-surface p-4 font-code text-[0.8125rem] leading-6"><code>{code.join('\n')}</code></pre>);
    } else if (line.startsWith('## ')) {
      blocks.push(<h2 key={key} className="mt-10 font-headline text-2xl font-semibold">{line.slice(3)}</h2>);
      index++;
    } else if (line.startsWith('> ')) {
      blocks.push(<p key={key} className="mt-6 border-l-2 border-primary pl-5 leading-8">{line.slice(2)}</p>);
      index++;
    } else if (line.startsWith('- ')) {
      blocks.push(<ul key={key} className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">{collect(/^- /).map(item => <li key={item}>{item}</li>)}</ul>);
    } else if (/^\d+\. /.test(line)) {
      blocks.push(<ol key={key} className="mt-4 list-decimal space-y-2 pl-5 leading-7 text-muted-foreground">{collect(/^\d+\. /).map(item => <li key={item}>{item}</li>)}</ol>);
    } else {
      blocks.push(<p key={key} className="mt-4 leading-8 text-muted-foreground">{line}</p>);
      index++;
    }
  }

  return <>{blocks}</>;
}
