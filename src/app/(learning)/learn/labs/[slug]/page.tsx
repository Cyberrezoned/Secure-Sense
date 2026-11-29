import { notFound } from 'next/navigation';

import { Dashboard } from '@/components/dashboard/dashboard';
import { dashboardData, labs } from '@/data/courses';
import { pageMetadata } from '@/lib/page-metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return labs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lab = labs.find(item => item.slug === slug);
  return lab ? pageMetadata(`${lab.title} Lab`, lab.description, `/learn/labs/${lab.slug}`) : {};
}

export default async function LabPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lab = labs.find(item => item.slug === slug);
  if (!lab) notFound();
  return <Dashboard data={dashboardData} lab={lab} />;
}
