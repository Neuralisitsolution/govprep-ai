export const dynamic = 'force-dynamic';

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';
import { generateMetadata as genMeta } from '@/lib/seo-helpers';
import { generateArticleSchema, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdBanner from '@/components/AdBanner';
import AIChatBot from '@/components/AIChatBot';
import ArticleCard from '@/components/ArticleCard';
import SocialShareButtons from '@/components/SocialShareButtons';

interface Props {
  params: { slug: string };
}

async function getArticle(slug: string) {
  await connectDB();
  const article = await Article.findOne({ slug }).lean();
  if (!article) return null;

  // Increment views
  await Article.updateOne({ slug }, { $inc: { views: 1 } });

  return JSON.parse(JSON.stringify(article));
}

async function getRelatedArticles(category: string, slug: string) {
  await connectDB();
  const articles = await Article.find({ category, slug: { $ne: slug } })
    .sort({ publishedAt: -1 })
    .limit(3)
    .lean();
  return JSON.parse(JSON.stringify(articles));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params.slug);
  if (!article) return {};
  return genMeta({
    title: article.title,
    description: article.summary,
    path: `/articles/${article.slug}`,
    type: 'article',
  });
}

const categoryLabels: Record<string, string> = {
  polity: 'Polity',
  economy: 'Economy',
  environment: 'Environment',
  science: 'Science & Tech',
  international: 'International',
  defence: 'Defence',
  'art-culture': 'Art & Culture',
};

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params.slug);
  if (!article) notFound();

  const relatedArticles = await getRelatedArticles(article.category, article.slug);

  const articleSchema = generateArticleSchema({
    title: article.title,
    summary: article.summary,
    slug: article.slug,
    publishedAt: article.publishedAt,
    category: article.category,
    tags: article.tags,
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: categoryLabels[article.category] || article.category, path: `/category/${article.category}` },
    { name: article.title, path: `/articles/${article.slug}` },
  ]);

  const faqSchema = article.faq?.length > 0 ? generateFAQSchema(article.faq) : null;

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <article className="container-main py-8">
        <Breadcrumbs items={[
          { name: categoryLabels[article.category] || article.category, href: `/category/${article.category}` },
          { name: article.title },
        ]} />

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-2">
            <span className="badge-saffron">{categoryLabels[article.category]}</span>
            {article.gsPapers?.map((gs: string) => (
              <span key={gs} className="badge-navy">{gs}</span>
            ))}
            {article.edition && <span className="badge-green capitalize">{article.edition} Edition</span>}
          </div>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl dark:text-white">
            {article.title}
          </h1>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{article.summary}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span>Source: {article.source}</span>
            <time dateTime={article.publishedAt}>{formattedDate}</time>
            <span>Quality Score: {article.qualityScore}/100</span>
          </div>
          <div className="mt-4">
            <SocialShareButtons title={article.title} slug={article.slug} socialMedia={article.socialMedia} />
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* Main content */}
          <div>
            {/* Article body */}
            <div className="article-content prose max-w-none dark:prose-invert" dangerouslySetInnerHTML={{ __html: article.content }} />

            <AdBanner className="my-8" slot="article-mid" format="horizontal" />

            {/* Exam Relevance */}
            <section className="mt-8 rounded-xl border border-saffron-200 bg-saffron-50 p-6 dark:border-saffron-800 dark:bg-saffron-900/20" aria-label="Exam relevance">
              <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">UPSC Exam Relevance</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-saffron-600 dark:text-saffron-400">Prelims Relevance</h3>
                  <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{article.prelimsRelevance}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-trigreen-600 dark:text-trigreen-400">Mains Relevance</h3>
                  <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{article.mainsRelevance}</p>
                </div>
              </div>
            </section>

            {/* Probable Questions */}
            {article.probableQuestions?.length > 0 && (
              <section className="mt-8" aria-label="Probable exam questions">
                <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Probable Exam Questions</h2>
                <div className="mt-4 space-y-4">
                  {article.probableQuestions.map((q: { type?: string; question?: string; options?: string[]; answer?: string; approach?: string; explanation?: string }, i: number) => (
                    <div key={i} className="card">
                      <span className="badge-navy mb-2">{q.type}</span>
                      <p className="font-medium text-gray-900 dark:text-white">{q.question}</p>
                      {q.options && (
                        <ul className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                          {q.options.map((opt, j) => (
                            <li key={j} className={opt === q.answer ? 'font-medium text-trigreen-600' : ''}>
                              {opt} {opt === q.answer && '✓'}
                            </li>
                          ))}
                        </ul>
                      )}
                      {q.approach && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400"><strong>Approach:</strong> {q.approach}</p>}
                      {q.explanation && <p className="mt-1 text-sm text-gray-500">{q.explanation}</p>}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* PYQ Connections */}
            {article.previousYearConnections?.length > 0 && (
              <section className="mt-8" aria-label="Previous year question connections">
                <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Previous Year Connections</h2>
                <ul className="mt-4 space-y-2">
                  {article.previousYearConnections.map((pyq: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <svg className="mt-0.5 h-4 w-4 shrink-0 text-saffron-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {pyq}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* FAQ */}
            {article.faq?.length > 0 && (
              <section className="mt-8" aria-label="Frequently asked questions">
                <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Frequently Asked Questions</h2>
                <div className="mt-4 space-y-4">
                  {article.faq.map((faq: { question: string; answer: string }, i: number) => (
                    <details key={i} className="card cursor-pointer">
                      <summary className="font-medium text-gray-900 dark:text-white">{faq.question}</summary>
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Tags */}
            {article.tags?.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {article.tags.map((tag: string) => (
                  <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <AdBanner slot="article-sidebar" format="rectangle" />

            {/* Key Terms */}
            {article.keyTerms?.length > 0 && (
              <div className="card">
                <h3 className="font-heading font-semibold text-gray-900 dark:text-white">Key Terms</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {article.keyTerms.map((term: string) => (
                    <span key={term} className="badge-saffron">{term}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Exam relevance sidebar */}
            {article.examRelevance?.length > 0 && (
              <div className="card">
                <h3 className="font-heading font-semibold text-gray-900 dark:text-white">Relevant For</h3>
                <div className="mt-3 space-y-2">
                  {article.examRelevance.map((exam: string) => (
                    <span key={exam} className="mr-2 inline-block badge-green">{exam}</span>
                  ))}
                </div>
              </div>
            )}

            <AdBanner slot="article-sidebar-2" format="rectangle" />
          </aside>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-12" aria-label="Related articles">
            <h2 className="mb-6 font-heading text-xl font-bold text-gray-900 dark:text-white">Related Articles</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedArticles.map((a: Record<string, unknown>) => (
                <ArticleCard
                  key={a._id as string}
                  title={a.title as string}
                  summary={a.summary as string}
                  slug={a.slug as string}
                  category={a.category as string}
                  gsPapers={a.gsPapers as string[]}
                  publishedAt={a.publishedAt as string}
                  source={a.source as string}
                />
              ))}
            </div>
          </section>
        )}
      </article>

      <AIChatBot />
    </>
  );
}
