import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';
import { generateDailyPdf } from '@/lib/pdf-generator';
import { generatePdfIntro } from '@/lib/ai-engine';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const articles = await Article.find({
      publishedAt: { $gte: today, $lt: tomorrow },
    })
      .sort({ qualityScore: -1 })
      .lean();

    if (articles.length === 0) {
      return NextResponse.json({ success: false, message: 'No articles found for today' });
    }

    const dateStr = today.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const introduction = await generatePdfIntro(articles.length, dateStr);

    const pdfArticles = articles.map((a) => ({
      title: a.title,
      summary: a.summary,
      category: a.category,
      gsPapers: a.gsPapers || [],
      keyTerms: a.keyTerms || [],
      prelimsRelevance: a.prelimsRelevance || '',
      mainsRelevance: a.mainsRelevance || '',
    }));

    const pdfPath = generateDailyPdf(
      pdfArticles,
      today.toISOString().split('T')[0],
      introduction
    );

    return NextResponse.json({
      success: true,
      pdfPath,
      articleCount: articles.length,
      date: dateStr,
    });
  } catch (error) {
    console.error('PDF generation cron error:', error);
    return NextResponse.json({ error: 'PDF generation failed' }, { status: 500 });
  }
}
