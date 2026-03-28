import type { NewsItem } from '../types';
import { fetchClient } from './apiClient';
import { MOCK_NEWS } from './mockData';

type NewsdataResponse = {
  status?: string;
  results?: Array<{
    article_id?: string;
    title?: string;
    description?: string;
    content?: string;
    source_id?: string;
    link?: string;
    pubDate?: string;
  }>;
};

function normalizeNewsItem(r: NonNullable<NewsdataResponse['results']>[number], index: number): NewsItem {
  return {
    id: r.article_id ?? `news-${index}`,
    title: r.title ?? 'Untitled',
    description: (r.description ?? r.content?.slice(0, 280) ?? '').trim() || 'No description available.',
    source: r.source_id ?? 'News',
    url: r.link ?? '#',
    publishedAt: r.pubDate ?? new Date().toISOString(),
  };
}

/**
 * Prefers NewsData.io when `VITE_NEWSDATA_API_KEY` is set; otherwise returns curated education mock feed.
 */
export async function fetchNews(): Promise<NewsItem[]> {
  const key = import.meta.env.VITE_NEWSDATA_API_KEY;
  if (!key) {
    return MOCK_NEWS;
  }

  try {
    const url = `https://newsdata.io/api/1/news?apikey=${encodeURIComponent(key)}&category=education&language=en`;
    const data = await fetchClient<NewsdataResponse>(url);
    if (data.status === 'success' && data.results?.length) {
      return data.results.map((r, i) => normalizeNewsItem(r, i));
    }
  } catch {
    /* fall through to mock */
  }

  return MOCK_NEWS;
}
