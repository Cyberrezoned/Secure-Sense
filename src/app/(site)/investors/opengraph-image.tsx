import { OG_SIZE, ogCard } from '@/lib/og-card';

export const alt = 'SuleZeen for investors: a technology group in logistics, cybersecurity and training';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogCard({
    eyebrow: 'For investors',
    title: ['One Nigerian', 'group. Three', 'tech businesses.'],
    background: '#F5F7EE',
    color: '#0C5040',
    accent: '#3f7d2c',
  });
}
