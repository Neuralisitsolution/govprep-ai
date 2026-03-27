export const dynamic = 'force-dynamic';

import type { Metadata } from 'next';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';
import { existsSync } from 'fs';
import path from 'path';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Daily PDF Compilations - GovPrep AI',
  description: 'Download daily current affairs PDF compilations for UPSC preparation. AI-curated and exam-focused.',
};

async function getAvailableDates() {
  await connectDB();
  const articles = await Article.aggregate([
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$publishedAt' },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: -1 } },
    { $limit: 30 },
  ]);

  return articles.map((a) => ({
    date: a._id as string,
    count: a.count as number,
    hasFile: existsSync(path.join(process.cwd(), 'public', 'pdfs', `daily-affairs-${a._id}.pdf`)),
  }));
}

export default async function DailyPdfPage() {
  const dates = await getAvailableDates();

  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'Daily PDF Compilations' }]} />

      <div className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
          Daily PDF Compilations
        </h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
          Download daily current affairs PDFs compiled at 9 PM every day. Perfect for offline reading and revision.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dates.map((d) => {
          const formatted = new Date(d.date + 'T00:00:00').toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          });

          return (
            <div key={d.date} className="card flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">{formatted}</h3>
                <p className="mt-1 text-sm text-gray-500">{d.count} articles compiled</p>
              </div>
              <div className="mt-4">
                {d.hasFile ? (
                  <a
                    href={`/pdfs/daily-affairs-${d.date}.pdf`}
                    download
                    className="inline-flex items-center gap-2 rounded-lg bg-saffron-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-saffron-600"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download PDF
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm text-gray-400">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    PDF generating at 9 PM
                  </span>
                )}
              </div>
            </div>
          );
        })}

        {dates.length === 0 && (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No compilations available yet. PDFs are generated daily at 9 PM IST.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
