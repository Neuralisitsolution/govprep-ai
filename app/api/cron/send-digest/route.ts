import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';
import User from '@/models/User';
import { sendDailyDigest } from '@/lib/email';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .substring(0, 100);
}

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();

    // Get yesterday's articles (digest sent in morning for previous day)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const articles = await Article.find({
      publishedAt: { $gte: yesterday, $lt: today },
    })
      .sort({ qualityScore: -1 })
      .limit(5)
      .lean();

    if (articles.length === 0) {
      return NextResponse.json({ success: false, message: 'No articles to send' });
    }

    const pdfDate = yesterday.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const articlesList = articles.map((a) => ({
      title: a.title,
      summary: a.summary,
      slug: a.slug || slugify(a.title),
    }));

    // Get all subscribed users
    const subscribers = await User.find({ subscribedToNewsletter: true }).lean();

    let sent = 0;
    let failed = 0;

    for (const user of subscribers) {
      try {
        const success = await sendDailyDigest(user.email, articlesList, pdfDate);
        if (success) sent++;
        else failed++;
      } catch {
        failed++;
      }
    }

    return NextResponse.json({
      success: true,
      totalSubscribers: subscribers.length,
      sent,
      failed,
      articleCount: articles.length,
    });
  } catch (error) {
    console.error('Send digest cron error:', error);
    return NextResponse.json({ error: 'Digest send failed' }, { status: 500 });
  }
}
