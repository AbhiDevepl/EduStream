import { useQuery } from '@tanstack/react-query';
import { fetchNews } from '../services/newsService';
import { queryKeys } from '../lib/queryKeys';
import { EmptyState, ErrorState } from '../components/ui/StateMessage';
import { Newspaper, ExternalLink } from 'lucide-react';

const NewsPage = () => {
  const { data: news, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.news,
    queryFn: fetchNews,
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Education news</h1>
        <p className="page-subtitle">
          NewsData.io when <code style={{ color: 'var(--accent-primary)' }}>VITE_NEWSDATA_API_KEY</code> is set; otherwise a curated
          mock feed so the UI stays shippable.
        </p>
      </div>

      {isLoading ? (
        <div className="skeleton" style={{ height: 400 }} />
      ) : isError ? (
        <ErrorState title="Could not load news." onRetry={() => refetch()} />
      ) : !news?.length ? (
        <EmptyState title="No articles" hint="Configure API key or check network." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {news.map((item) => (
            <article key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.35 }}>
                  <Newspaper size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8, color: 'var(--accent-primary)' }} />
                  {item.title}
                </h2>
                <a href={item.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-label="Open article">
                  <ExternalLink size={20} />
                </a>
              </div>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item.description}</p>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {item.source} · {new Date(item.publishedAt).toLocaleString()}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default NewsPage;
