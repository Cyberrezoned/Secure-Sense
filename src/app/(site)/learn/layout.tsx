import { ProgressSync } from '@/components/learn/progress-sync';

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProgressSync />
      {children}
    </>
  );
}
