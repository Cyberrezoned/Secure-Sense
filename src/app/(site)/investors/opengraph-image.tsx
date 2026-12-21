import { OG_SIZE, ogCard } from '@/lib/og-card';

export const alt = 'SuleZeen for investors: supply chain, cybersecurity and tech training';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogCard({
    eyebrow: 'For investors',
    title: ['One Nigerian', 'company. Three', 'tech businesses.'],
    background: '#ffffff',
    color: '#141924',
    accent: '#1f6fe0',
  });
}
