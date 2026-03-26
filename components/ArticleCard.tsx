import Link from 'next/link';

interface ArticleCardProps {
  title: string;
  summary: string;
  slug: string;
  category: string;
  gsPapers: string[];
  publishedAt: string;
  source: string;
  examRelevance?: string[];
  edition?: string;
}

const categoryColors: Record<string, string> = {
  polity: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  economy: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  environment: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  science: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  international: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  defence: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'art-culture': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
};

const categoryLabels: Record<string, string> = {
  polity: 'Polity',
  economy: 'Economy',
  environment: 'Environment',
  science: 'Science & Tech',
  international: 'International',
  defence: 'Defence',
  'art-culture': 'Art & Culture',
};

export default function ArticleCard({
  title,
  summary,
  slug,
  category,
  gsPapers,
  publishedAt,
  source,
  examRelevance,
  edition,
}: ArticleCardProps) {
  const formattedDate = new Date(publishedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <article className="card group animate-fade-in" role="article">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`badge ${categoryColors[category] || 'bg-gray-100 text-gray-700'}`}>
          {categoryLabels[category] || category}
        </span>
        {gsPapers.map((gs) => (
          <span key={gs} className="badge-navy">
            {gs}
          </span>
        ))}
        {edition && (
          <span className="badge-saffron capitalize">{edition}</span>
        )}
      </div>

      <Link href={`/articles/${slug}`} className="mt-3 block">
        <h3 className="font-heading text-lg font-semibold text-gray-900 group-hover:text-saffron-500 dark:text-white dark:group-hover:text-saffron-400">
          {title}
        </h3>
      </Link>

      <p className="mt-2 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
        {summary}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-500">
          <span>{source}</span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={publishedAt}>{formattedDate}</time>
        </div>
        {examRelevance && examRelevance.length > 0 && (
          <div className="flex gap-1">
            {examRelevance.map((exam) => (
              <span key={exam} className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                {exam}
              </span>
            ))}
          </div>
        )}
      </div>

      <Link
        href={`/articles/${slug}`}
        className="mt-3 inline-flex items-center text-sm font-medium text-saffron-500 hover:text-saffron-600"
        aria-label={`Read full analysis of ${title}`}
      >
        Read Full Analysis
        <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </article>
  );
}
