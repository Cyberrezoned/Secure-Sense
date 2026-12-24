import Link from 'next/link';
import { Activity, ArrowRight, Building2, Factory, GraduationCap, Hospital, Landmark, Rocket } from 'lucide-react';

import { CtaBanner } from '@/components/company/cta-banner';
import { PageHero } from '@/components/company/page-hero';
import { StandardsSlider } from '@/components/company/standards-slider';
import { SectionHeading } from '@/components/company/section-heading';
import { Button } from '@/components/ui/button';
import { emailHref } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Industry Solutions',
  'Security and infrastructure programmes shaped to the obligations of financial services, healthcare, critical infrastructure, and product teams.',
  '/solutions'
);

const sectors = [
  {
    title: 'Fintech and payments',
    description: 'PCI DSS alignment, API security, identity hardening, customer trust, and cloud resilience for fast-moving financial products.',
    icon: Landmark,
  },
  {
    title: 'Healthcare and healthtech',
    description: 'Protection for sensitive records, third-party systems, internal workflows, and compliance-heavy environments.',
    icon: Hospital,
  },
  {
    title: 'Critical infrastructure and OT',
    description: 'Support for environments where operational continuity and system integrity matter as much as confidentiality.',
    icon: Factory,
  },
  {
    title: 'SaaS and digital products',
    description: 'Security architecture, secure SDLC, assurance responses, and scalable controls for product-led organisations.',
    icon: Rocket,
  },
  {
    title: 'Public sector and institutions',
    description: 'Programmes that balance governance, risk, and implementation while handling large stakeholder environments.',
    icon: Building2,
  },
  {
    title: 'Education and NGOs',
    description: 'Pragmatic security and compliance support for mission-driven teams with complex data and distributed collaboration.',
    icon: GraduationCap,
  },
];

const scenarioCards = [
  {
    title: 'Launch a stronger security baseline',
    description: 'Stand up core controls, identify high-risk exposures, and build a prioritised roadmap instead of reacting ad hoc.',
  },
  {
    title: 'Pass customer and regulatory scrutiny',
    description: 'Prepare for audits, assurance questionnaires, and control reviews with evidence-backed workflows.',
  },
  {
    title: 'Reduce operational risk during growth',
    description: 'Add secure architecture, cloud guardrails, and remediation programmes before complexity outruns the team.',
  },
  {
    title: 'Modernise detection and response',
    description: 'Tighten visibility, incident readiness, and remediation loops across people, tooling, and leadership reporting.',
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        scene="scanner"
        eyebrow="ZeenTheCyber / Industry solutions"
        title="Security work shaped by your sector."
        description="ZeenTheCyber tailors cybersecurity services to regulated sectors, growing product teams, and complex operational environments."
        actions={
          <>
            <Button asChild size="lg">
              <Link href={emailHref('Industry security enquiry')}>
                Discuss your environment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/cybersecurity">Review services</Link>
            </Button>
          </>
        }
      />

      <section className="shell py-20 md:py-24">
        <SectionHeading
          eyebrow="Sectors"
          title="Where we work."
          description="Each sector brings its own regulations, data and operating limits."
        />
        <div data-stagger className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sectors.map((sector) => {
            const Icon = sector.icon;

            return (
              <div key={sector.title} data-tilt className="surface p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-headline text-2xl font-semibold text-foreground">{sector.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{sector.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="shell pb-20 md:pb-24">
        <SectionHeading
          eyebrow="Common situations"
          title="What usually brings teams to us."
          description="Four starting points and the work each one involves."
        />
        <div data-stagger="fade" className="mt-10 grid gap-5 md:grid-cols-2">
          {scenarioCards.map((scenario) => (
            <div key={scenario.title} data-tilt className="surface p-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                  <Activity className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-headline text-2xl font-semibold text-foreground">{scenario.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{scenario.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="shell pb-20 md:pb-24">
        <CtaBanner
          title="Tell us about your environment."
          description="Share your sector, the obligations you work under and the help you need."
          primaryHref={emailHref('Industry security enquiry')}
          primaryLabel="Email us"
          secondaryHref="/platform"
          secondaryLabel="See the security tools"
        />
      </div>
      <StandardsSlider />
    </>
  );
}
