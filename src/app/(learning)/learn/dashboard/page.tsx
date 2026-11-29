import { Dashboard } from '@/components/dashboard/dashboard';
import { dashboardData } from '@/data/courses';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Learning Dashboard',
  'Study AI foundations, data analytics and content creation with SuleZeen Studio, and practise in short interactive labs.',
  '/learn/dashboard',
);

export default function DashboardPage() {
  return <Dashboard data={dashboardData} />;
}
