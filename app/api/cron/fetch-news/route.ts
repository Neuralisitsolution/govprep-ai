import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { fetchAllFeeds } from '@/lib/rss-fetcher';
import { generateArticleContent } from '@/lib/ai-engine';
import { checkArticleQuality } from '@/lib/quality-checker';
import Article from '@/models/Article';

function getEdition(): 'morning' | 'afternoon' | 'evening' {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
}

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
  // Verify cron secret
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const edition = getEdition();
    const feedItems = await fetchAllFeeds();

    let published = 0;
    let skipped = 0;
    let failed = 0;

    // Process top 15 items per edition
    const itemsToProcess = feedItems.slice(0, 15);

    for (const item of itemsToProcess) {
      try {
        // Check if article already exists
        const slug = slugify(item.title);
        const exists = await Article.findOne({ slug });
        if (exists) {
          skipped++;
          continue;
        }

        // Generate AI content
        const generated = await generateArticleContent({
          title: item.title,
          content: item.content,
          source: item.source,
          link: item.link,
        });

        if (!generated) {
          failed++;
          continue;
        }

        // Quality check
        const quality = checkArticleQuality(generated);
        if (!quality.passed) {
          console.log(`Quality check failed for "${item.title}": ${quality.score}/100 - ${quality.issues.join(', ')}`);
          failed++;
          continue;
        }

        // Save article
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
      } catch (error) {
        console.error(`Error processing "${item.title}":`, error);
        failed++;
      }
    }

    // Ping Google about new content
    if (published > 0) {
      try {
        const sitemapUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/sitemap.xml`;
        await fetch(`https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`);
      } catch {
        console.log('Failed to ping Google sitemap');
      }
    }

    return NextResponse.json({
      success: true,
      edition,
      published,
      skipped,
      failed,
      total: itemsToProcess.length,
    });
  } catch (error) {
    console.error('Cron fetch-news error:', error);
    return NextResponse.json({ error: 'Cron job failed' }, { status: 500 });
  }
}
