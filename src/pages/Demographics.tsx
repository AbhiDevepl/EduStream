import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchDemographics } from '../services/demographicsService';
import { queryKeys } from '../lib/queryKeys';
import { EmptyState, ErrorState } from '../components/ui/StateMessage';
import { Globe, Search } from 'lucide-react';

const DemographicsPage = () => {
  const [filter, setFilter] = useState('');

  const { data: rows, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.demographics,
    queryFn: fetchDemographics,
  });

  const filtered = useMemo(() => {
    if (!rows?.length) return [];
    const q = filter.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.currency.toLowerCase().includes(q),
    );
  }, [rows, filter]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Demographics</h1>
        <p className="page-subtitle">
          REST Countries — flags, ISO codes, and currency names for geography literacy and reporting rollups.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Globe size={22} color="var(--accent-primary)" />
          <div className="search-bar" style={{ flex: 1, backgroundColor: 'var(--bg-tertiary)' }}>
            <Search className="search-icon" size={18} />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter by country, code, or currency..."
              aria-label="Filter countries"
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="skeleton" style={{ height: 500 }} />
      ) : isError ? (
        <ErrorState title="Failed to load demographics." onRetry={() => refetch()} />
      ) : filtered.length === 0 ? (
        <EmptyState title="No matches" hint="Clear the filter to see the full catalog." />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 16,
          }}
        >
          {filtered.map((c) => (
            <div
              key={c.code}
              className="card"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
                padding: 20,
              }}
            >
              {c.flag ? (
                <img src={c.flag} alt="" width={40} height={28} style={{ borderRadius: 4, objectFit: 'cover', flexShrink: 0 }} />
              ) : (
                <div style={{ width: 40, height: 28, background: 'var(--bg-tertiary)', borderRadius: 4 }} />
              )}
              <div style={{ minWidth: 0 }}>
                <h3 style={{ fontWeight: 600, fontSize: '0.98rem', marginBottom: 4 }}>{c.name}</h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                  {c.code} · pop. {c.population.toLocaleString()}
                </p>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.8rem',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  {c.currency}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DemographicsPage;
