export const dynamic = 'force-dynamic';

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';
import { generateMetadata as genMeta, generateBreadcrumbSchema } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleCard from '@/components/ArticleCard';
import AdBanner from '@/components/AdBanner';

interface Props {
  params: { category: string };
}

const categoryMeta: Record<string, { name: string; description: string }> = {
  polity: { name: 'Polity', description: 'Indian Polity, Constitution, Governance, and Government Policies for UPSC preparation.' },
  economy: { name: 'Economy', description: 'Indian Economy, Budget, Banking, Finance, and Economic Development for exam preparation.' },
  environment: { name: 'Environment', description: 'Environment, Ecology, Climate Change, and Biodiversity topics for UPSC and government exams.' },
  science: { name: 'Science & Technology', description: 'Science and Technology, Space, IT, and Innovation topics for competitive exams.' },
  international: { name: 'International Relations', description: 'International Relations, Diplomacy, and World Affairs for UPSC preparation.' },
  defence: { name: 'Defence & Security', description: 'Defence, Internal Security, and Military Affairs for government exam preparation.' },
  'art-culture': { name: 'Art & Culture', description: 'Art, Culture, Heritage, History, and Society topics for UPSC preparation.' },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const meta = categoryMeta[params.category];
  if (!meta) return {};
  return genMeta({ title: `${meta.name} Current Affairs`, description: meta.description, path: `/category/${params.category}` });
}

async function getArticles(category: string) {
  await connectDB();
  const articles = await Article.find({ category }).sort({ publishedAt: -1 }).limit(30).lean();
  return JSON.parse(JSON.stringify(articles));
}

export default async function CategoryPage({ params }: Props) {
  const meta = categoryMeta[params.category];
  if (!meta) notFound();

  const articles = await getArticles(params.category);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: meta.name, path: `/category/${params.category}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="container-main py-8">
        <Breadcrumbs items={[{ name: meta.name }]} />

        <header className="mb-8">
          <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">{meta.name}</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{meta.description}</p>
        </header>

        <AdBanner className="mb-8" slot="category-top" format="horizontal" />

        {articles.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article: Record<string, unknown>) => (
              <ArticleCard
                key={article._id as string}
                title={article.title as string}
                summary={article.summary as string}
                slug={article.slug as string}
                category={article.category as string}
                gsPapers={article.gsPapers as string[]}
                publishedAt={article.publishedAt as string}
                source={article.source as string}
                examRelevance={article.examRelevance as string[]}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
            <h3 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">No articles yet</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Articles for {meta.name} will appear here once our AI generates them from the latest news.
            </p>
          </div>
        )}

        <AdBanner className="mt-8" slot="category-bottom" format="horizontal" />
      </div>
    </>
  );
}
