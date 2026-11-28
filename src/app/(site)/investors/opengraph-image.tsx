import { OG_SIZE, ogCard } from '@/lib/og-card';

export const alt = 'SuleZeen for investors: verifiable trust for agricultural trade';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogCard({
    eyebrow: 'For investors',
    title: ['Verifiable trust', 'for agricultural', 'trade.'],
    background: '#ffffff',
    color: '#141924',
    accent: '#1f6fe0',
  });
}
