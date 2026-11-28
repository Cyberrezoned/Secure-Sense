'use client';

/** Last resort when the root layout itself fails, so it brings its own document. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeContent: 'center', padding: 24, fontFamily: 'system-ui, sans-serif', color: '#141924', background: '#ffffff' }}>
        <title>Something went wrong | SuleZeen</title>
        <h1 style={{ fontSize: 28, margin: 0 }}>Something went wrong.</h1>
        <p style={{ maxWidth: 420, lineHeight: 1.7 }}>The page could not be loaded. Try again, or email admin@zeenthecyber.online if it keeps happening.</p>
        <button type="button" onClick={reset} style={{ justifySelf: 'start', padding: '12px 20px', border: 0, background: '#141924', color: '#ffffff', cursor: 'pointer' }}>Try again</button>
      </body>
    </html>
  );
}
