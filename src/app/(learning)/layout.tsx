import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

import { ProgressSync } from '@/components/learn/progress-sync';
import { TiltLayer } from '@/components/tilt-layer';
import { InteractionLayer } from '@/components/interaction-layer';
import '../micro-interactions.css';

/**
 * The learning dashboard is a full-screen app with its own sidebar, so it sits
 * outside the public header and footer. It links back to the main site from
 * its top bar and lists the SuleZeen products on its Home tab.
 */
export default function LearningLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgressSync />
      {children}
      <TiltLayer />
      <InteractionLayer />
      {process.env.VERCEL === '1' ? <><Analytics /><SpeedInsights /></> : null}
    </>
  );
}
