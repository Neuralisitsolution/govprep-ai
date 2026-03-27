import Parser from 'rss-parser';

const parser = new Parser({
  timeout: 15000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (compatible; GovPrepAI/1.0)',
  },
});

export interface FeedItem {
  title: string;
  content: string;
  link: string;
  pubDate: string;
  source: string;
  sourceUrl: string;
  category: string;
}

const RSS_FEEDS = [
  {
    url: 'https://www.thehindu.com/news/national/feeder/default.rss',
    source: 'The Hindu',
    category: 'polity',
  },
  {
    url: 'https://indianexpress.com/section/india/feed/',
    source: 'Indian Express',
    category: 'polity',
  },
  {
    url: 'https://ddnews.gov.in/rss',
    source: 'DD News',
    category: 'polity',
  },
  {
    url: 'https://www.thehindu.com/business/feeder/default.rss',
    source: 'The Hindu Business',
    category: 'economy',
  },
  {
    url: 'https://timesofindia.indiatimes.com/rssfeeds/1221656.cms',
    source: 'Times of India',
    category: 'polity',
  },
  {
    url: 'https://feeds.feedburner.com/ndtvnews-india-news',
    source: 'NDTV',
    category: 'polity',
  },
  {
    url: 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml',
    source: 'Hindustan Times',
    category: 'polity',
  },
];

export async function fetchAllFeeds(): Promise<FeedItem[]> {
  const allItems: FeedItem[] = [];

  const results = await Promise.allSettled(
    RSS_FEEDS.map(async (feed) => {
      try {
        const parsed = await parser.parseURL(feed.url);
        return parsed.items.map((item) => ({
          title: item.title || '',
          content: item.contentSnippet || item.content || item.summary || '',
          link: item.link || '',
          pubDate: item.pubDate || new Date().toISOString(),
          source: feed.source,
          sourceUrl: feed.url,
          category: feed.category,
        }));
      } catch (error) {
        console.error(`Error fetching ${feed.source}:`, error);
        return [];
      }
    })
  );

  for (const result of results) {
    if (result.status === 'fulfilled') {
      allItems.push(...result.value);
    }
  }

  allItems.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

  return allItems;
}
