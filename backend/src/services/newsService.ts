import { env } from '../config/env.js';
import { db } from '../db/index.js';
import { newsCache } from '../db/schema.js';
import { eq } from 'drizzle-orm';

export interface NewsArticle {
  title: string;
  description: string;
  source: { name: string };
  url: string;
  publishedAt: string;
}

const NEWS_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

export async function fetchNews(keywords: string[], country?: string): Promise<NewsArticle[]> {
  const cleanKeywords = keywords.map(k => k.trim()).filter(Boolean).slice(0, 5);
  if (cleanKeywords.length === 0) return [];

  const query = cleanKeywords.join(' OR ');
  const cacheKey = `${(country || 'global').toLowerCase()}::${query.toLowerCase()}`;

  try {
    const [cached] = await db.select().from(newsCache).where(eq(newsCache.query, cacheKey)).limit(1);
    if (cached && Date.now() - new Date(cached.fetchedAt).getTime() < NEWS_CACHE_TTL_MS) {
      return (cached.articles as NewsArticle[]) || [];
    }
  } catch (err) {
    console.warn('News cache read skipped:', err instanceof Error ? err.message : err);
  }

  if (!env.NEWS_API_KEY || env.NEWS_API_KEY === 'enter your api') {
    return [];
  }

  try {
    const url = new URL('https://newsapi.org/v2/everything');
    url.searchParams.set('q', query);
    url.searchParams.set('sortBy', 'relevancy');
    url.searchParams.set('pageSize', '5');
    url.searchParams.set('language', 'en');
    url.searchParams.set('apiKey', env.NEWS_API_KEY);

    const response = await fetch(url.toString());
    const data = await response.json() as { status: string; articles?: NewsArticle[] };

    if (data.status !== 'ok' || !data.articles) {
      console.warn('NewsAPI returned non-ok status:', data.status);
      return [];
    }

    const articles = data.articles.slice(0, 5).map(a => ({
      title: a.title || '',
      description: a.description || '',
      source: { name: a.source?.name || 'Unknown' },
      url: a.url || '',
      publishedAt: a.publishedAt || '',
    }));

    try {
      await db
        .insert(newsCache)
        .values({ query: cacheKey, articles, fetchedAt: new Date() })
        .onConflictDoUpdate({
          target: newsCache.query,
          set: { articles, fetchedAt: new Date() },
        });
    } catch (err) {
      console.warn('News cache write skipped:', err instanceof Error ? err.message : err);
    }

    return articles;
  } catch (error) {
    console.error('NewsAPI fetch failed:', error);
    return [];
  }
}

export function formatNewsContext(articles: NewsArticle[]): string {
  if (articles.length === 0) return 'No recent news articles found.';

  return articles.map((a, i) =>
    `[${i + 1}] "${a.title}" — ${a.source.name} (${a.publishedAt?.slice(0, 10) || 'recent'})\n${a.description || 'No description.'}`
  ).join('\n\n');
}
