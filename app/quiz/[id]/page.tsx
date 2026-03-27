export const dynamic = 'force-dynamic';

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { connectDB } from '@/lib/mongodb';
import Quiz from '@/models/Quiz';
import { generateMetadata as genMeta, generateQuizSchema } from '@/lib/seo-helpers';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuizComponent from '@/components/QuizComponent';

interface Props {
  params: { id: string };
}

async function getQuiz(id: string) {
  try {
    await connectDB();
    const quiz = await Quiz.findById(id).lean();
    if (!quiz) return null;
    await Quiz.updateOne({ _id: id }, { $inc: { totalAttempts: 1 } });
    return JSON.parse(JSON.stringify(quiz));
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const quiz = await getQuiz(params.id);
  if (!quiz) return {};
  return genMeta({
    title: quiz.title,
    description: `Take this ${quiz.questions?.length || 10}-question current affairs quiz for UPSC and government exam preparation.`,
    path: `/quiz/${quiz._id}`,
  });
}

export default async function QuizPage({ params }: Props) {
  const quiz = await getQuiz(params.id);
  if (!quiz) notFound();

  const quizSchema = generateQuizSchema({
    title: quiz.title,
    description: `Daily current affairs quiz with ${quiz.questions?.length || 10} questions`,
    id: quiz._id,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quizSchema) }} />

      <div className="container-main py-8">
        <Breadcrumbs items={[
          { name: 'Daily Quiz', href: '/quiz' },
          { name: quiz.title },
        ]} />

        <QuizComponent title={quiz.title} questions={quiz.questions} quizId={quiz._id} />
      </div>
    </>
  );
}
