import { OG_SIZE, ogCard } from '@/lib/og-card';

export const alt = 'SuleZeen Studio: tech training and content creation';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogCard({
    eyebrow: 'Studio / Cybersecurity, cloud, software, AI, content',
    title: ['Learn tech.', 'Create content.', 'Earn from it.'],
    background: '#192820',
    color: '#f4f3eb',
    accent: '#bdf35c',
  });
}
