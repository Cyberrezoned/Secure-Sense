import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };

/** A plain type-led social card in the colours of the page it represents. */
export function ogCard({ eyebrow, title, background, color, accent }: {
  eyebrow: string;
  title: string[];
  background: string;
  color: string;
  accent: string;
}) {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background, color }}>
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 2, textTransform: 'uppercase' }}>{eyebrow}</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 88, lineHeight: 1.05, letterSpacing: -3 }}>
          {title.map((line, index) => <div key={line} style={{ display: 'flex', color: index === title.length - 1 ? accent : color }}>{line}</div>)}
        </div>
        <div style={{ display: 'flex', fontSize: 30 }}>SuleZeen</div>
      </div>
    ),
    OG_SIZE,
  );
}
