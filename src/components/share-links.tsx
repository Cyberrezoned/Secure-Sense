import { SITE_URL } from '@/lib/site';

/**
 * Share links as plain anchors: no third-party script, nothing loaded until a
 * visitor chooses to follow one. Each shared URL is tagged so the visits it
 * brings back can be told apart in analytics.
 */
export function ShareLinks({ path, title }: { path: string; title: string }) {
  const tagged = (source: string) => {
    const url = new URL(path, SITE_URL);
    url.searchParams.set('utm_source', source);
    url.searchParams.set('utm_medium', 'social');
    url.searchParams.set('utm_campaign', 'share');
    return url.toString();
  };
  const encode = encodeURIComponent;
  const networks = [
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encode(tagged('linkedin'))}` },
    { name: 'X', href: `https://twitter.com/intent/tweet?text=${encode(title)}&url=${encode(tagged('x'))}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encode(tagged('facebook'))}` },
    { name: 'WhatsApp', href: `https://wa.me/?text=${encode(`${title} ${tagged('whatsapp')}`)}` },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-5 text-sm">
      <span className="text-muted-foreground">Share</span>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {networks.map(network => (
          <li key={network.name}>
            <a className="inline-block py-1 font-medium underline decoration-hairline underline-offset-4 hover:decoration-current" href={network.href} target="_blank" rel="noopener noreferrer">
              {network.name}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
