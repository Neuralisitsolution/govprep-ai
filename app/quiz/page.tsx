export const dynamic = 'force-dynamic';

import Link from 'next/link';
import type { Metadata } from 'next';
import { connectDB } from '@/lib/mongodb';
import Quiz from '@/models/Quiz';
import { generateMetadata as genMeta } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = genMeta({
  title: 'Daily Current Affairs Quiz',
  description: 'Test your current affairs knowledge with AI-generated daily quizzes for UPSC, SSC, Banking, and Railway exams.',
  path: '/quiz',
});

async function getQuizzes() {
  try {
    await connectDB();
    const quizzes = await Quiz.find({}).sort({ date: -1 }).limit(30).lean();
    return JSON.parse(JSON.stringify(quizzes));
  } catch {
    return [];
  }
}

export default async function QuizListPage() {
  const quizzes = await getQuizzes();

  return (
    <div className="container-main py-8">
      <Breadcrumbs items={[{ name: 'Daily Quiz' }]} />

      <header className="mb-8">
        <h1 className="font-heading text-3xl font-extrabold text-gray-900 dark:text-white">Daily Current Affairs Quiz</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Test your preparation with 10 MCQs based on the latest current affairs. New quiz every day at 9 PM.
        </p>
      </header>

      {quizzes.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {quizzes.map((quiz: Record<string, unknown>) => {
            const dateStr = new Date(quiz.date as string).toLocaleDateString('en-IN', {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            });
            return (
              <Link key={quiz._id as string} href={`/quiz/${quiz._id}`} className="card group transition-transform hover:-translate-y-1">
                <h3 className="font-heading font-semibold text-gray-900 group-hover:text-saffron-500 dark:text-white">
                  {quiz.title as string}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{dateStr}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-500">{(quiz.questions as unknown[])?.length || 10} Questions</span>
                  <span className="text-sm font-medium text-saffron-500 group-hover:underline">Start Quiz →</span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border-2 border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-saffron-100 dark:bg-saffron-900/30">
            <svg className="h-8 w-8 text-saffron-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">No Quizzes Yet</h3>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Daily quizzes are generated at 9 PM based on the day&apos;s current affairs. Check back soon!
          </p>
        </div>
      )}
    </div>
  );
}
