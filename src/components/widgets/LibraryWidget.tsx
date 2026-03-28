import { useQuery } from '@tanstack/react-query';
import { fetchLibraryBooks } from '../../services/libraryService';
import { queryKeys } from '../../lib/queryKeys';
import { Library, CheckCircle, XCircle } from 'lucide-react';

export const LibraryWidget = () => {
  const { data: books, isLoading, isError } = useQuery({
    queryKey: queryKeys.library('education textbooks', 8),
    queryFn: () => fetchLibraryBooks('education textbooks', 8),
  });

  return (
    <div className="card">
      <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Library size={20} color="var(--success)" />
        Library Status (Most Requested)
      </h3>
      {isLoading ? (
        <div className="skeleton" style={{ height: '120px' }} />
      ) : isError ? (
        <p style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>Library catalog unavailable.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {books?.map(book => (
            <div key={book.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{book.title}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{book.author}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 500, color: book.available ? 'var(--success)' : 'var(--text-muted)' }}>
                {book.available ? <CheckCircle size={16} /> : <XCircle size={16} />}
                {book.available ? 'Available' : 'Checked Out'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
