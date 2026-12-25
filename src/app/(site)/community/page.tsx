import Link from 'next/link';
import { ArrowRight, BookOpen, FileSearch, GraduationCap, Sparkles } from 'lucide-react';

import { CtaBanner } from '@/components/company/cta-banner';
import { PageHero } from '@/components/company/page-hero';
import { SectionHeading } from '@/components/company/section-heading';
import { SaveCourse, SavedCourses } from '@/components/learn/save-course';
import { ContentAnalysis } from '@/components/community/content-analysis';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { articles, formatArticleDate } from '@/lib/articles';
import { emailHref } from '@/lib/contact';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata(
  'Research',
  'Threat analysis, explainers, and security engineering articles from the ZeenTheCyber community.',
  '/community'
);

const resourceTracks = [
  {
    title: 'Threat intelligence',
    copy: 'Briefings and explainers for evolving attack patterns, cloud risk, AI misuse, and emerging enterprise exposures.',
    icon: BookOpen,
  },
  {
    title: 'Learning and enablement',
    copy: 'Material for analysts, engineers, founders and people starting out.',
    icon: GraduationCap,
  },
  {
    title: 'Article analysis',
    copy: 'Request a summary, suggested tags and a content review for security text you provide.',
    icon: Sparkles,
  },
];

export default function CommunityPage() {
  return (
    <>
      <PageHero
        scene="scanner"
        eyebrow="ZeenTheCyber / Research and resources"
        title="Research and tools for practical cybersecurity."
        description="Explore cybersecurity research and practical guidance from ZeenTheCyber. Read about threats, learn how attacks affect everyday systems, and find steps you can take to protect them."
        actions={
          <Button asChild size="lg">
            <Link href="#analysis">
              Analyse an article
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      <section className="shell py-20 md:py-24">
        <SectionHeading
          eyebrow="What you will find"
          title="Read, learn and check."
          description="Threat explainers, learning material and an article analysis tool."
        />
        <div data-stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {resourceTracks.map((track) => {
            const Icon = track.icon;

            return (
              <div key={track.title} data-tilt className="surface p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-6 font-headline text-2xl font-semibold text-foreground">{track.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{track.copy}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="analysis" className="shell pb-20 md:pb-24">
        <SectionHeading
          eyebrow="Article analysis"
          title="Review a security article with a summary and suggested tags."
          description="Paste the source text for analysis, then check the generated summary and categories against the original before using them."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-tilt className="surface p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
              <FileSearch className="h-5 w-5" />
            </div>
            <h3 className="mt-6 font-headline text-2xl font-semibold text-foreground">Before you rely on it</h3>
            <div className="mt-4 space-y-3">
              {[
                'The text you submit is sent to Google’s Gemini API. Do not paste confidential or personal information.',
                'A summary can be wrong or leave things out. Check it against the original.',
                'Treat suggested tags and the content review as a starting point, not a verdict.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-1 h-2.5 w-2.5 rounded-full bg-primary" />
                  <p className="text-sm leading-7 text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <ContentAnalysis />
        </div>
      </section>

      <SavedCourses kind="article" hrefBase="/community/blog" heading="Your saved articles" courses={articles.map(({ slug, title }) => ({ slug, title }))} />

      <section className="shell pb-20 md:pb-24">
        <SectionHeading
          eyebrow="Articles"
          title="Two guides to start with."
          description="Zero-day vulnerabilities and phishing, with steps you can take."
        />
        <div data-stagger className="mt-10 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <Card key={article.slug} data-tilt className="rounded-lg border-hairline bg-card/75">
              <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
                <CardTitle className="font-headline text-2xl">{article.title}</CardTitle>
                <SaveCourse kind="article" slug={article.slug} title={article.title} />
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-muted-foreground">{article.summary}</p>
                <p className="mt-3 text-xs text-muted-foreground">
                  {article.author}, updated <time dateTime={article.updated}>{formatArticleDate(article.updated)}</time>
                </p>
              </CardContent>
              <CardFooter>
                <Button asChild variant="ghost" className="px-0 text-primary hover:bg-transparent">
                  <Link href={`/community/blog/${article.slug}`}>
                    Read<span className="sr-only">: {article.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <div className="shell pb-20 md:pb-24">
        <CtaBanner
          title="Need this research applied to your own environment?"
          description="Tell us what you run and what worries you, and we will scope the work with you."
          primaryHref={emailHref('Research and security program enquiry')}
          primaryLabel="Discuss a programme"
          secondaryHref="/platform"
          secondaryLabel="See the security tools"
        />
      </div>
    </>
  );
}
