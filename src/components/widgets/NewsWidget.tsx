import { useQuery } from '@tanstack/react-query';
import { fetchNews } from '../../services/newsService';
import { queryKeys } from '../../lib/queryKeys';
import { Newspaper, ExternalLink } from 'lucide-react';

export const NewsWidget = () => {
  const { data: news, isLoading, isError } = useQuery({ queryKey: queryKeys.news, queryFn: fetchNews });

  return (
    <div className="card">
      <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Newspaper size={20} color="var(--accent-primary)" />
        Education News Feed
      </h3>
      {isLoading ? (
        <div className="skeleton" style={{ height: '150px' }} />
      ) : isError ? (
        <p style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>News feed unavailable.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {news?.map(item => (
            <div key={item.id} style={{ paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  {item.title}
                </h4>
                <a href={item.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>
                  <ExternalLink size={16} />
                </a>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                {item.description}
              </p>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {item.source} • {new Date(item.publishedAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
