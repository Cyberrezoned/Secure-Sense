import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { WorkflowExplorer } from '@/components/company/workflow-explorer';
import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { NicheNews } from '@/components/news/niche-news';
import { Stage } from '@/components/three/stage';
import { Button } from '@/components/ui/button';
import { SULEZEEN_MVP_URL, businesses } from '@/lib/company';
import { pageMetadata } from '@/lib/page-metadata';
import { SITE_URL } from '@/lib/site';

export const metadata = pageMetadata(
  'Agricultural Logistics and Produce Tracking',
  'Vehicle dispatch, produce tracking and verified handover for Nigerian agricultural marketplaces, tested with a truckload of maize from Nasarawa to Lagos.',
  '/logistics',
);

const capabilities = [
  { name: 'Dispatch', question: 'What left, and on which vehicle?', detail: 'Record the produce, its grade and quantity, and the vehicle that carries it before it leaves.' },
  { name: 'Track', question: 'Where is it now?', detail: 'Follow the produce between origin and destination, so buyers and sellers work from the same information.' },
  { name: 'Hand over', question: 'Did it arrive as agreed?', detail: 'The buyer checks the produce against the dispatch record and confirms the handover.' },
];

const participants = [
  { name: 'Marketplaces', action: 'See every delivery in one place.', detail: 'Dispatch vehicles, follow produce in transit and know when each order has reached its buyer.' },
  { name: 'Warehouses and aggregators', action: 'Grade the produce. Sign the record.', detail: 'Keep a clear record of the produce you receive, hold and release.' },
  { name: 'Farmers', action: 'Show what you supplied.', detail: 'Graded produce becomes a signed record that helps you reach buyers on fairer terms.' },
  { name: 'Merchants and buyers', action: 'Order against a real record.', detail: 'Know the grade and origin before the produce arrives, and confirm what you receive.' },
];

const CAPABILITY_BADGES = ['icon-truck', 'icon-pin', 'icon-maize'] as const;

export default function LogisticsPage() {
  return (
    <div data-motion-area="supply">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs({ name: 'SuleZeen Logistics', path: '/logistics' }),
          { '@type': 'Service', name: businesses[0].name, serviceType: businesses[0].category, description: businesses[0].description, url: `${SITE_URL}/logistics`, areaServed: 'NG', provider: { '@id': `${SITE_URL}/#organization` } },
        ],
      }} />
      <section className="border-b border-hairline">
        <div className="shell editorial-section">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_0.8fr] lg:items-end lg:gap-16">
            <h1 className="editorial-title max-w-4xl">See where it is.<br />Know it arrived.</h1>
            <div className="border-l-2 border-primary pl-6">
              <p className="lede">Dispatch, tracking and verified handover for agricultural marketplaces in Nigeria.</p>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">We provide the technology that keeps farms, warehouses, vehicles and buyers on the same record.</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button asChild size="lg" data-magnetic><Link href="/logistics/contact">Talk to our team<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
            <a href={SULEZEEN_MVP_URL} className="text-link">Try the MVP<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
          <Stage scene="route" className="mt-10 h-[320px] sm:h-[420px] lg:h-[500px]" />
        </div>
      </section>

      <section className="shell editorial-section" aria-labelledby="capabilities-title">
        <h2 id="capabilities-title" className="display-2 max-w-2xl">Three questions, answered on every trip.</h2>
        <dl data-stagger className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {capabilities.map((item, index) => (
            <div key={item.name} data-swing className="border-t-2 border-primary pt-6">
              <Stage scene={CAPABILITY_BADGES[index]} className="mb-2 h-[120px] w-[140px] -ml-3" />
              <dt className="text-sm font-semibold text-primary">{item.name}</dt>
              <dd className="mt-3 text-2xl font-medium leading-snug">{item.question}</dd>
              <dd className="mt-4 text-sm leading-7 text-muted-foreground">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="how-it-works" className="shell scroll-mt-24 pb-16 md:pb-24"><WorkflowExplorer mode="supply" /></section>

      <section id="maize-pilot" aria-labelledby="pilot-title" className="scroll-mt-24 border-y border-hairline bg-surface">
        <div className="shell editorial-section grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <h2 id="pilot-title" className="max-w-xl text-3xl leading-tight sm:text-4xl">Field pilot: a truckload of dried maize from Nasarawa to Lagos</h2>
            <p className="mt-5 max-w-xl leading-7">We tested the idea with one truckload of dried maize. Our food technologist graded the maize, so the shipment carried a quality assessment alongside its origin and destination.</p>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">The MVP brings that information into a shared delivery record. Our goal is to give aggregators and SEC-accredited warehouses a clearer view of the produce they handle, and to help producers gain fairer access to buyers.</p>
            <a href={SULEZEEN_MVP_URL} className="text-link mt-7">Explore the MVP<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
          <figure>
            <Image src="/images/brand/sulezeen-mvp-preview.jpg" width={1280} height={735} sizes="(min-width: 1024px) 50vw, 100vw" alt="The SuleZeen MVP website beside a phone showing a graded maize deposit and an electronic warehouse receipt." className="h-auto w-full rounded-lg border border-hairline" />
            <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">Product preview with illustrative deposit and receipt details.</figcaption>
          </figure>
        </div>
      </section>

      <section id="who-it-is-for" className="shell editorial-section grid scroll-mt-24 gap-10 lg:grid-cols-[0.7fr_1.5fr] lg:gap-20" aria-labelledby="participants-title">
        <div>
          <h2 id="participants-title" className="display-2 max-w-sm">Everyone who touches the produce.</h2>
          <p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">Designed to run in a phone or computer browser, for places where the network is weak.</p>
        </div>
        <dl data-stagger>
          {participants.map(participant => (
            <div key={participant.name} data-swing className="grid gap-3 border-t border-hairline py-7 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <dt className="text-sm font-semibold">{participant.name}</dt>
              <dd>
                <p className="text-xl font-medium leading-snug">{participant.action}</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{participant.detail}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="border-t border-hairline bg-surface"><NicheNews topic="supply" /></div>

      <section className="border-t border-hairline">
        <div data-reveal="fade" className="shell flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="max-w-2xl">
            <h2 className="display-2">Bring us a route.</h2>
            <p className="mt-5 leading-7 text-muted-foreground">Tell us what you move, where it starts and where it ends. We will show you how the record would work.</p>
          </div>
          <Button asChild size="lg" className="self-start md:shrink-0"><Link href="/logistics/contact">Contact SuleZeen Logistics<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </div>
  );
}
