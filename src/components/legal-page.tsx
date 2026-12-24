import Link from 'next/link';
import { Stage, type SceneName } from '@/components/three/stage';

export type LegalSection = { id: string; heading: string; paragraphs?: string[]; items?: Array<[string, string]> | string[] };

/** Shared layout for the privacy policy and terms of use. */
export function LegalPage({ title, summary, effective, sections, other, badge }: {
  title: string;
  summary: string;
  effective: string;
  sections: LegalSection[];
  other: { href: string; label: string };
  /** A 3D badge beside the title. */
  badge?: SceneName;
}) {
  return (
    <div className="shell py-14 md:py-20">
      <header className="flex max-w-4xl items-center justify-between gap-8 border-b border-hairline pb-8">
        <div className="max-w-3xl">
        <h1 className="display-1">{title}</h1>
        <p className="lede mt-5">{summary}</p>
        <p className="mt-5 text-sm text-muted-foreground">Effective {effective}. See also our <Link href={other.href} className="underline underline-offset-4">{other.label}</Link>.</p>
        </div>
        {badge ? <Stage scene={badge} className="hidden h-[170px] w-[180px] shrink-0 sm:block" /> : null}
      </header>
      <div className="mt-10 grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
        <nav aria-label="On this page" className="h-fit lg:sticky lg:top-28">
          <ul className="space-y-1 border-l border-hairline text-sm">
            {sections.map(section => (
              <li key={section.id}><a className="block py-1.5 pl-4 text-muted-foreground hover:text-foreground" href={`#${section.id}`}>{section.heading}</a></li>
            ))}
          </ul>
        </nav>
        <div className="max-w-3xl">
          {sections.map(section => (
            <section key={section.id} id={section.id} className="scroll-mt-28 pb-10">
              <h2 className="font-headline text-2xl font-semibold">{section.heading}</h2>
              {section.paragraphs?.map(paragraph => <p key={paragraph} className="mt-4 leading-8 text-muted-foreground">{paragraph}</p>)}
              {section.items ? (
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-muted-foreground">
                  {section.items.map(item => typeof item === 'string'
                    ? <li key={item}>{item}</li>
                    : <li key={item[0]}><strong className="font-semibold text-foreground">{item[0]}.</strong> {item[1]}</li>)}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
