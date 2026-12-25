import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { Stage } from '@/components/three/stage';
import { SaveCourse } from '@/components/learn/save-course';
import { ShareLinks } from '@/components/share-links';
import { Button } from '@/components/ui/button';
import { articles, findArticle, formatArticleDate } from '@/lib/articles';
import { pageMetadata } from '@/lib/page-metadata';
import { SITE_URL } from '@/lib/site';

type ArticlePageProps = { params: Promise<{ id: string }> };

/** Prerender every article so the set is static and crawlable. */
export function generateStaticParams() {
  return articles.map(article => ({ id: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = findArticle((await params).id);
  if (!article) return { title: 'Article not found', robots: { index: false, follow: false } };
  return pageMetadata(article.title, article.summary, `/community/blog/${article.slug}`);
}

// `params` is a Promise in Next 16; reading it synchronously yielded undefined,
// so every id resolved to nothing and the route 404'd for all posts.
export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = findArticle((await params).id);
  if (!article) notFound();

  const path = `/community/blog/${article.slug}`;

  return (
    <div className="shell max-w-3xl py-12 md:py-16">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs({ name: 'Research', path: '/community' }, { name: article.title, path }),
          {
            '@type': 'BlogPosting',
            headline: article.title,
            description: article.summary,
            datePublished: article.published,
            dateModified: article.updated,
            mainEntityOfPage: `${SITE_URL}${path}`,
            author: { '@type': 'Organization', name: article.author, url: SITE_URL },
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ],
      }} />
      <Button variant="ghost" asChild className="mb-8 -ml-4">
        <Link href="/community">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to research
        </Link>
      </Button>
      <article>
        <header className="mb-8 grid gap-6 border-b border-hairline pb-8 md:grid-cols-[minmax(0,1fr)_180px] md:items-end">
          <div>
          <h1 className="display-1">{article.title}</h1>
          <div className="mt-4 -ml-3"><SaveCourse kind="article" slug={article.slug} title={article.title} /></div>
          <p className="mt-2 text-sm text-muted-foreground">
            By {article.author}. Published <time dateTime={article.published}>{formatArticleDate(article.published)}</time>,
            updated <time dateTime={article.updated}>{formatArticleDate(article.updated)}</time>.
          </p>
          </div>
          <Stage scene="icon-megaphone" className="hidden h-[170px] md:block" />
        </header>
        <p className="lede">{article.intro}</p>
        {article.sections.map(section => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-headline text-2xl font-semibold">{section.heading}</h2>
            {section.paragraphs?.map(paragraph => <p key={paragraph} className="mt-4 leading-8 text-muted-foreground">{paragraph}</p>)}
            {section.items ? (
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-muted-foreground">
                {section.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            ) : null}
          </section>
        ))}
      </article>
      <div className="mt-12">
        <ShareLinks path={path} title={article.title} />
      </div>
    </div>
  );
}
