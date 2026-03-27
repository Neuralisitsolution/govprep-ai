export const dynamic = 'force-dynamic';

import type { Metadata } from 'next';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';
import ArticleCard from '@/components/ArticleCard';
import SearchBar from '@/components/SearchBar';
import Breadcrumbs from '@/components/Breadcrumbs';

interface Props {
  searchParams: { q?: string };
}

export function generateMetadata({ searchParams }: Props): Metadata {
  return {
    title: searchParams.q ? `Search: ${searchParams.q} | GovPrep AI` : 'Search | GovPrep AI',
    description: 'Search current affairs articles, topics, and exam-relevant content on GovPrep AI.',
  };
}

async function searchArticles(query: string) {
  if (!query) return [];
  try {
    await connectDB();
    const articles = await Article.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .limit(20)
      .lean();
    return JSON.parse(JSON.stringify(articles));
  } catch {
    // Fallback to regex search if text index not available
    try {
      const articles = await Article.find({
        $or: [
          { title: { $regex: query, $options: 'i' } },
          { summary: { $regex: query, $options: 'i' } },
          { tags: { $regex: query, $options: 'i' } },
        ],
      })
        .sort({ publishedAt: -1 })
        .limit(20)
        .lean();
      return JSON.parse(JSON.stringify(articles));
    } catch {
      return [];
    }
  }
}

export default async function SearchPage({ searchParams }: Props) {
  const query = searchParams.q || '';
  const articles = query ? await searchArticles(query) : [];

  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'Search' }]} />

      <header className="mb-8">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">Search</h1>
        <div className="mt-4 max-w-xl">
          <SearchBar />
        </div>
      </header>

      {query && (
        <p className="mb-6 text-gray-600 dark:text-gray-400">
          {articles.length > 0
            ? `Found ${articles.length} result${articles.length !== 1 ? 's' : ''} for "${query}"`
            : `No results found for "${query}"`}
        </p>
      )}

      {articles.length > 0 && (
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
            />
          ))}
        </div>
      )}

      {query && articles.length === 0 && (
        <div className="rounded-xl border-2 border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
          <h3 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">No Results Found</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Try searching with different keywords or browse our categories.
          </p>
        </div>
      )}
    </div>
  );
}
