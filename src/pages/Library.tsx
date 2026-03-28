import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchLibraryBooks } from '../services/libraryService';
import { queryKeys } from '../lib/queryKeys';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { EmptyState, ErrorState } from '../components/ui/StateMessage';
import { Library, Search, CheckCircle, XCircle } from 'lucide-react';

const LibraryPage = () => {
  const [q, setQ] = useState('education textbooks');
  const debouncedQ = useDebouncedValue(q, 450);

  const { data: books, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.library(debouncedQ, 24),
    queryFn: () => fetchLibraryBooks(debouncedQ, 24),
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Library catalog</h1>
        <p className="page-subtitle">
          Open Library search with simulated availability — production would tie into your ILS/LMS circulation API.
        </p>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
          <Library size={22} color="var(--success)" aria-hidden />
          <div className="search-bar" style={{ flex: 1, minWidth: 240, backgroundColor: 'var(--bg-tertiary)' }}>
            <Search className="search-icon" size={18} />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && refetch()}
              placeholder="Search titles, subjects..."
              aria-label="Library search"
            />
          </div>
          <button type="button" className="nav-item" style={{ width: 'auto', padding: '12px 20px' }} onClick={() => refetch()}>
            Search
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="skeleton" style={{ height: 420 }} />
      ) : isError ? (
        <ErrorState title="Open Library request failed." onRetry={() => refetch()} />
      ) : !books?.length ? (
        <EmptyState title="No titles found" hint="Try another keyword — STEM, literature, or author names." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
          {books.map((book) => (
            <div
              key={book.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                minHeight: 160,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 6 }}>{book.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{book.author}</p>
                </div>
                {book.coverId ? (
                  <img
                    src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`}
                    alt=""
                    width={56}
                    height={84}
                    style={{ borderRadius: 6, objectFit: 'cover', flexShrink: 0 }}
                  />
                ) : null}
              </div>
              <div
                style={{
                  marginTop: 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: book.available ? 'var(--success)' : 'var(--text-muted)',
                }}
              >
                {book.available ? <CheckCircle size={18} /> : <XCircle size={18} />}
                {book.available ? 'Available' : 'Checked out'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LibraryPage;
