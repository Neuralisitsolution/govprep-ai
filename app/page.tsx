export const dynamic = 'force-dynamic';

import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import NewsletterSignup from '@/components/NewsletterSignup';
import AdBanner from '@/components/AdBanner';
import AIChatBot from '@/components/AIChatBot';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';

const categories = [
  { name: 'Polity', slug: 'polity', icon: '🏛️', description: 'Constitution, Governance & Policy' },
  { name: 'Economy', slug: 'economy', icon: '📊', description: 'Budget, Banking & Finance' },
  { name: 'Environment', slug: 'environment', icon: '🌍', description: 'Ecology, Climate & Biodiversity' },
  { name: 'Science & Tech', slug: 'science', icon: '🔬', description: 'Space, IT & Innovation' },
  { name: 'International', slug: 'international', icon: '🌐', description: 'Diplomacy & World Affairs' },
  { name: 'Defence', slug: 'defence', icon: '🛡️', description: 'Security & Military' },
  { name: 'Art & Culture', slug: 'art-culture', icon: '🎭', description: 'Heritage, History & Society' },
];

const examCards = [
  { name: 'UPSC CSE', slug: 'upsc', description: 'Civil Services Examination', papers: 'Prelims + Mains + Interview' },
  { name: 'SSC CGL', slug: 'ssc', description: 'Staff Selection Commission', papers: 'Tier I + Tier II' },
  { name: 'Banking', slug: 'banking', description: 'IBPS, SBI & RBI Exams', papers: 'Prelims + Mains' },
  { name: 'Railway', slug: 'railway', description: 'RRB NTPC & Group D', papers: 'CBT 1 + CBT 2' },
];

async function getArticles() {
  try {
    await connectDB();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const articles = await Article.find({ publishedAt: { $gte: today } })
      .sort({ publishedAt: -1 })
      .limit(12)
      .lean();

    if (articles.length === 0) {
      const recentArticles = await Article.find({})
        .sort({ publishedAt: -1 })
        .limit(12)
        .lean();
      return JSON.parse(JSON.stringify(recentArticles));
    }

    return JSON.parse(JSON.stringify(articles));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const articles = await getArticles();

  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0A0F2C] to-[#1a237e] py-16 sm:py-20 lg:py-24" aria-label="Hero">
        <div className="container-main text-center">
          <div className="mx-auto max-w-3xl">
            <span className="badge bg-saffron-500/20 text-saffron-300">AI-Powered Platform</span>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              <span className="text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>Your Daily Dose of</span>
              <span className="block text-gradient-hero mt-2" style={{ filter: 'drop-shadow(0 2px 4px rgba(255,153,51,0.3))' }}>
                Current Affairs
              </span>
            </h1>
            <p className="mt-4 text-base sm:text-lg" style={{ color: '#CBD5E1' }}>
              AI-curated, exam-focused current affairs for UPSC, SSC, Banking &amp; Railway aspirants. Updated 3 times daily.
            </p>
            <p className="mt-2 text-sm" style={{ color: '#94A3B8' }}>{todayFormatted}</p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center rounded-lg px-8 py-3.5 text-base font-semibold text-white transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-saffron-500 focus:ring-offset-2"
                style={{ backgroundColor: '#FF9933', boxShadow: '0 4px 14px rgba(255,153,51,0.4)' }}
              >
                Take Today&apos;s Quiz
              </Link>
              <Link
                href="#todays-articles"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/30 bg-transparent px-8 py-3.5 text-base font-semibold text-white transition-all hover:border-white/60 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2"
              >
                Read Today&apos;s Analysis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Edition Tabs + Articles */}
      <section id="todays-articles" className="container-main py-12" aria-label="Today's articles">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">
            Today&apos;s Current Affairs
          </h2>
          <div className="flex gap-2">
            <span className="badge-saffron">Morning</span>
            <span className="badge bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">Afternoon</span>
            <span className="badge bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">Evening</span>
          </div>
        </div>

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
                edition={article.edition as string}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-saffron-100 dark:bg-saffron-900/30">
              <svg className="h-8 w-8 text-saffron-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">Content Coming Soon</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Our AI is preparing today&apos;s current affairs analysis. Articles are published at 6 AM, 12 PM, and 6 PM daily.
            </p>
          </div>
        )}

        <AdBanner className="mt-8" slot="home-mid" format="horizontal" />
      </section>

      {/* Categories */}
      <section className="bg-gray-50 py-12 dark:bg-gray-900" aria-label="Browse by category">
        <div className="container-main">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-gray-900 dark:text-white">
            Browse by Category
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="card group text-center transition-transform hover:-translate-y-1"
              >
                <span className="text-3xl" role="img" aria-label={cat.name}>{cat.icon}</span>
                <h3 className="mt-2 font-heading font-semibold text-gray-900 group-hover:text-saffron-500 dark:text-white">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Cards */}
      <section className="container-main py-12" aria-label="Exam-wise preparation">
        <h2 className="mb-8 text-center font-heading text-2xl font-bold text-gray-900 dark:text-white">
          Exam-Wise Preparation
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {examCards.map((exam) => (
            <Link key={exam.slug} href={`/exam/${exam.slug}`} className="card group text-center transition-transform hover:-translate-y-1">
              <h3 className="font-heading text-xl font-bold text-saffron-500">{exam.name}</h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{exam.description}</p>
              <p className="mt-2 text-xs text-gray-500">{exam.papers}</p>
              <span className="mt-3 inline-block text-sm font-medium text-trigreen-500 group-hover:underline">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-main py-12">
        <NewsletterSignup />
      </section>

      <AdBanner className="container-main mb-12" slot="home-bottom" format="horizontal" />

      <AIChatBot />
    </>
  );
}
