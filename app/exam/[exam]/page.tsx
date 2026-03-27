export const dynamic = 'force-dynamic';

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';
import { generateMetadata as genMeta, generateBreadcrumbSchema } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleCard from '@/components/ArticleCard';
import AdBanner from '@/components/AdBanner';

interface Props {
  params: { exam: string };
}

const examMeta: Record<string, { name: string; fullName: string; description: string; syllabus: string[] }> = {
  upsc: {
    name: 'UPSC CSE',
    fullName: 'Union Public Service Commission - Civil Services Examination',
    description: 'Current affairs tailored for UPSC CSE Prelims and Mains preparation. GS Paper-wise analysis with answer writing tips.',
    syllabus: ['GS Paper 1 - History, Geography, Society', 'GS Paper 2 - Polity, Governance, IR', 'GS Paper 3 - Economy, Environment, S&T', 'GS Paper 4 - Ethics, Integrity, Aptitude', 'Essay Paper', 'Optional Subject'],
  },
  ssc: {
    name: 'SSC CGL',
    fullName: 'Staff Selection Commission - Combined Graduate Level',
    description: 'Current affairs for SSC CGL Tier I and Tier II preparation. Focus on General Awareness section.',
    syllabus: ['General Intelligence & Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English Comprehension'],
  },
  banking: {
    name: 'Banking Exams',
    fullName: 'IBPS PO/Clerk, SBI PO/Clerk, RBI Grade B',
    description: 'Current affairs for banking exams with focus on economy, finance, and banking sector developments.',
    syllabus: ['General/Financial Awareness', 'Banking Awareness', 'Economy & Budget', 'Government Schemes', 'RBI Policies'],
  },
  railway: {
    name: 'Railway Exams',
    fullName: 'RRB NTPC, Group D, ALP',
    description: 'Current affairs for Railway recruitment exams with focus on general awareness and general science.',
    syllabus: ['General Awareness', 'General Science', 'Indian Polity', 'Indian Economy', 'Current Events'],
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const meta = examMeta[params.exam];
  if (!meta) return {};
  return genMeta({ title: `${meta.name} Current Affairs`, description: meta.description, path: `/exam/${params.exam}` });
}

async function getArticles(exam: string) {
  await connectDB();
  const examLabel = examMeta[exam]?.name.split(' ')[0] || exam.toUpperCase();
  const articles = await Article.find({ examRelevance: { $in: [examLabel, exam.toUpperCase()] } })
    .sort({ publishedAt: -1 })
    .limit(30)
    .lean();
  return JSON.parse(JSON.stringify(articles));
}

export default async function ExamPage({ params }: Props) {
  const meta = examMeta[params.exam];
  if (!meta) notFound();

  const articles = await getArticles(params.exam);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: meta.name, path: `/exam/${params.exam}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="container-main py-8">
        <Breadcrumbs items={[{ name: 'Exams' }, { name: meta.name }]} />

        <header className="mb-8">
          <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">{meta.name} Current Affairs</h1>
          <p className="mt-1 text-sm text-gray-500">{meta.fullName}</p>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{meta.description}</p>
        </header>

        {/* Syllabus */}
        <div className="card mb-8">
          <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">Key Syllabus Areas</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {meta.syllabus.map((item) => (
              <span key={item} className="badge-saffron">{item}</span>
            ))}
          </div>
        </div>

        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Latest Articles for {meta.name}</h2>
          <Link href="/quiz" className="btn-primary text-sm">Take Quiz</Link>
        </div>

        <AdBanner className="mb-8" slot="exam-top" format="horizontal" />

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
              Exam-specific articles for {meta.name} will appear once content is generated.
            </p>
          </div>
        )}

        <AdBanner className="mt-8" slot="exam-bottom" format="horizontal" />
      </div>
    </>
  );
}
