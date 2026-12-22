'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { brandForPath } from '@/lib/brand-scope';
import { CyberLogo } from '@/components/cybersecurity/cyber-logo';

import { cn } from '@/lib/utils';

const subBrands = {
  logistics: { name: 'Logistics', href: '/logistics', mark: '/images/logistics/mark.svg' },
  academy: { name: 'Academy', href: '/academy', mark: '/images/academy/mark.svg' },
} as const;

/**
 * The wordmark. Shared by the header and footer so each brand is defined once.
 */
export function BrandLockup({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const brand = brandForPath(usePathname());
  if (brand === 'cyber') {
    return <Link href="/cybersecurity" onClick={onNavigate} className={cn('inline-flex shrink-0', className)} aria-label="ZeenTheCyber home">
      <CyberLogo tagline />
    </Link>;
  }
  if (brand !== 'sulezeen') {
    const { name, href, mark } = subBrands[brand];
    return <Link href={href} onClick={onNavigate} className={cn('sub-brand shrink-0', className)} aria-label={`SuleZeen ${name} home`}>
      <Image src={mark} alt="" width={40} height={40} unoptimized />
      <span><span className="sub-brand-group">SuleZeen</span><span className="sub-brand-name">{name}</span></span>
    </Link>;
  }
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className={cn('group inline-flex shrink-0 items-center rounded-sm bg-white px-2 py-2', className)}
      aria-label="SuleZeen home"
    >
      <Image src="/images/brand/sulezeen-logo.png" alt="SuleZeen" width={1664} height={388} className="h-auto w-[160px]" priority />
    </Link>
  );
}
