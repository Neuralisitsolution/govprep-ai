import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Article from '@/models/Article';
import User from '@/models/User';
import { sendDailyDigest } from '@/lib/email';
import { existsSync } from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  // Support both Bearer token (Vercel cron) and query param (manual test)
  const authHeader = request.headers.get('authorization');
  const secretParam = request.nextUrl.searchParams.get('secret');
  const cronSecret = process.env.CRON_SECRET;

  if (authHeader !== `Bearer ${cronSecret}` && secretParam !== cronSecret) {
    return NextResponse.json(
      { error: 'Unauthorized. Use ?secret=YOUR_CRON_SECRET or Bearer token.' },
      { status: 401 }
    );
  }

  try {
    await connectDB();
    console.log('[Digest] Starting daily email digest...');

    // Get articles from last 24 hours
    const oneDayAgo = new Date();
    oneDayAgo.setHours(oneDayAgo.getHours() - 24);

    let articles = await Article.find({
      publishedAt: { $gte: oneDayAgo },
    })
      .sort({ qualityScore: -1 })
      .limit(5)
      .lean();

    // Fallback: if no recent articles, get latest 5
    if (articles.length === 0) {
      console.log('[Digest] No articles from last 24h, fetching latest articles');
      articles = await Article.find({})
        .sort({ publishedAt: -1 })
        .limit(5)
        .lean();
    }

    const today = new Date();
    const pdfDate = today.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    // Check if PDF is available for today
    const todayStr = today.toISOString().split('T')[0];
    const pdfAvailable = existsSync(
      path.join(process.cwd(), 'public', 'pdfs', `daily-affairs-${todayStr}.pdf`)
    );

    const articlesList = articles.map((a) => ({
      title: a.title,
      summary: a.summary,
      slug: a.slug,
      category: a.category,
      gsPapers: a.gsPapers || [],
      prelimsRelevance: a.prelimsRelevance || '',
      mainsRelevance: a.mainsRelevance || '',
    }));

    // Get all active subscribers
    const subscribers = await User.find({ subscribedToNewsletter: true }).lean();
    console.log(`[Digest] Found ${subscribers.length} subscribers, ${articles.length} articles`);

    if (subscribers.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No subscribers found',
        articleCount: articles.length,
      });
    }

    let sent = 0;
    let failed = 0;

    for (const user of subscribers) {
      try {
        const success = await sendDailyDigest(
          user.email,
          user.name || '',
          articlesList,
          pdfDate,
          pdfAvailable
        );
        if (success) {
          sent++;
          console.log(`[Digest] Sent to: ${user.email}`);
        } else {
          failed++;
          console.log(`[Digest] Failed for: ${user.email}`);
        }
      } catch (err) {
        failed++;
        console.error(`[Digest] Error sending to ${user.email}:`, err);
      }
    }

    console.log(`[Digest] Complete: ${sent} sent, ${failed} failed out of ${subscribers.length} subscribers`);

    return NextResponse.json({
      success: true,
      totalSubscribers: subscribers.length,
      sent,
      failed,
      articleCount: articles.length,
      pdfAvailable,
      date: pdfDate,
    });
  } catch (error) {
    console.error('[Digest] Cron error:', error);
    return NextResponse.json({ error: 'Digest send failed', details: String(error) }, { status: 500 });
  }
}
