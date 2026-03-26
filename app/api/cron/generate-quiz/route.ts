import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { generateQuiz } from '@/lib/ai-engine';
import Article from '@/models/Article';
import Quiz from '@/models/Quiz';

export async function GET(request: NextRequest) {
  // Verify cron secret
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();

    // Check if today's quiz already exists
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const existingQuiz = await Quiz.findOne({
      date: { $gte: today, $lt: tomorrow },
    });

    if (existingQuiz) {
      return NextResponse.json({ message: 'Quiz already exists for today', quizId: existingQuiz._id });
    }

    // Get today's articles for quiz generation
    const articles = await Article.find({
      publishedAt: { $gte: today },
    })
      .sort({ publishedAt: -1 })
      .limit(15)
      .lean();

    if (articles.length < 3) {
      // If not enough today's articles, get recent ones
      const recentArticles = await Article.find({})
        .sort({ publishedAt: -1 })
        .limit(15)
        .lean();

      if (recentArticles.length < 3) {
        return NextResponse.json({ error: 'Not enough articles to generate quiz' }, { status: 400 });
      }

      articles.push(...recentArticles);
    }

    const quizData = await generateQuiz(
      articles.map((a) => ({ title: a.title, content: a.summary || a.content.substring(0, 500) }))
    );

    if (!quizData || !quizData.questions || quizData.questions.length < 5) {
      return NextResponse.json({ error: 'Failed to generate quality quiz' }, { status: 500 });
    }

    const dateStr = today.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    const quiz = await Quiz.create({
      title: quizData.title || `Daily Current Affairs Quiz - ${dateStr}`,
      date: today,
      questions: quizData.questions.slice(0, 10),
    });

    return NextResponse.json({
      success: true,
      quizId: quiz._id,
      questionsCount: quiz.questions.length,
    });
  } catch (error) {
    console.error('Cron generate-quiz error:', error);
    return NextResponse.json({ error: 'Quiz generation failed' }, { status: 500 });
  }
}
