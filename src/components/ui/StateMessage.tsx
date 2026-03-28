import type { ReactNode } from 'react';
import { AlertCircle, Inbox } from 'lucide-react';

export function EmptyState({
  title,
  hint,
  icon,
}: {
  title: string;
  hint?: string;
  icon?: ReactNode;
}) {
  return (
    <div
      className="card"
      style={{
        textAlign: 'center',
        padding: '48px 24px',
        color: 'var(--text-secondary)',
        borderStyle: 'dashed',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12, color: 'var(--text-muted)' }}>
        {icon ?? <Inbox size={40} strokeWidth={1.25} />}
      </div>
      <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>{title}</p>
      {hint ? <p style={{ fontSize: '0.9rem', maxWidth: 420, margin: '0 auto' }}>{hint}</p> : null}
    </div>
  );
}

export function ErrorState({ title, onRetry }: { title: string; onRetry?: () => void }) {
  return (
    <div
      className="card"
      style={{
        textAlign: 'center',
        padding: '40px 24px',
        color: 'var(--danger)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
        <AlertCircle size={36} strokeWidth={1.25} />
      </div>
      <p style={{ fontWeight: 600, marginBottom: onRetry ? 16 : 0 }}>{title}</p>
      {onRetry ? (
        <button type="button" className="nav-item" style={{ display: 'inline-flex', width: 'auto', margin: '0 auto' }} onClick={onRetry}>
          Retry
        </button>
      ) : null}
    </div>
  );
}
