import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { fetchAllFeeds } from '@/lib/rss-fetcher';
import { generateArticleContent } from '@/lib/ai-engine';
import { generateQuiz } from '@/lib/ai-engine';
import { checkArticleQuality } from '@/lib/quality-checker';
import Article from '@/models/Article';
import Quiz from '@/models/Quiz';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .substring(0, 100);
}

function getEdition(): 'morning' | 'afternoon' | 'evening' {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
}

export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret');
  if (secret !== process.env.CRON_SECRET) {
    return NextResponse.json(
      { error: 'Add ?secret=YOUR_CRON_SECRET to the URL' },
      { status: 401 }
    );
  }

  const results: string[] = [];

  try {
    await connectDB();
    results.push('Connected to MongoDB');

    // Step 1: Fetch RSS feeds
    results.push('Fetching RSS feeds...');
    const feedItems = await fetchAllFeeds();
    results.push(`Fetched ${feedItems.length} items from RSS feeds`);

    if (feedItems.length === 0) {
      return NextResponse.json({ results, error: 'No RSS items found' }, { status: 500 });
    }

    // Step 2: Generate articles (process top 5 for quick seeding)
    const edition = getEdition();
    let published = 0;
    let failed = 0;

    const itemsToProcess = feedItems.slice(0, 5);
    results.push(`Processing ${itemsToProcess.length} articles with AI...`);

    for (const item of itemsToProcess) {
      try {
        const slug = slugify(item.title);
        const exists = await Article.findOne({ slug });
        if (exists) {
          results.push(`Skipped (exists): ${item.title.substring(0, 50)}...`);
          continue;
        }

        results.push(`Generating AI content for: ${item.title.substring(0, 50)}...`);
        const generated = await generateArticleContent({
          title: item.title,
          content: item.content,
          source: item.source,
          link: item.link,
        });

        if (!generated) {
          failed++;
          results.push(`FAILED (AI returned null): ${item.title.substring(0, 50)}`);
          continue;
        }

        const quality = checkArticleQuality(generated);
        results.push(`Quality score: ${quality.score}/100 ${quality.passed ? 'PASSED' : 'FAILED'}`);

        // Save even if quality is below 70 during seeding (to show content)
        await Article.create({
          title: generated.title,
          slug,
          summary: generated.summary,
          content: generated.content,
          category: generated.category,
          tags: generated.tags,
          gsPapers: generated.gsPapers,
          prelimsRelevance: generated.prelimsRelevance,
          mainsRelevance: generated.mainsRelevance,
          probableQuestions: generated.probableQuestions,
          previousYearConnections: generated.previousYearConnections,
          keyTerms: generated.keyTerms,
          faq: generated.faq,
          examRelevance: generated.examRelevance,
          socialMedia: generated.socialMedia,
          source: item.source,
          sourceUrl: item.link,
          qualityScore: quality.score,
          edition,
          publishedAt: new Date(),
        });

        published++;
        results.push(`PUBLISHED: ${generated.title.substring(0, 50)}`);
      } catch (error) {
        failed++;
        results.push(`ERROR: ${item.title.substring(0, 50)} - ${String(error)}`);
      }
    }

    results.push(`Articles done: ${published} published, ${failed} failed`);

    // Step 3: Generate quiz if we have articles
    if (published > 0) {
      results.push('Generating daily quiz...');
      try {
        const articles = await Article.find({}).sort({ publishedAt: -1 }).limit(10).lean();
        const quizData = await generateQuiz(
          articles.map((a) => ({ title: a.title, content: a.summary || a.content.substring(0, 500) }))
        );

        if (quizData && quizData.questions && quizData.questions.length >= 5) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const dateStr = today.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

          await Quiz.create({
            title: quizData.title || `Daily Current Affairs Quiz - ${dateStr}`,
            date: today,
            questions: quizData.questions.slice(0, 10),
          });
          results.push(`Quiz created with ${quizData.questions.length} questions`);
        } else {
          results.push('Quiz generation returned insufficient questions');
        }
      } catch (error) {
        results.push(`Quiz error: ${String(error)}`);
      }
    }

    return NextResponse.json({
      success: true,
      published,
      failed,
      results,
    });
  } catch (error) {
    results.push(`Fatal error: ${String(error)}`);
    return NextResponse.json({ error: 'Seed failed', results }, { status: 500 });
  }
}
