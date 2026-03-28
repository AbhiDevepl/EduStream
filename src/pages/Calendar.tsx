import { useQuery } from '@tanstack/react-query';
import { fetchHolidays } from '../services/holidaysService';
import { queryKeys } from '../lib/queryKeys';
import { EmptyState, ErrorState } from '../components/ui/StateMessage';
import { Calendar as CalendarIcon } from 'lucide-react';

const CalendarPage = () => {
  const { data: holidays, isLoading, isError, refetch } = useQuery({
    queryKey: queryKeys.holidays,
    queryFn: fetchHolidays,
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Academic calendar</h1>
        <p className="page-subtitle">
          Calendarific when <code style={{ color: 'var(--accent-primary)' }}>VITE_CALENDARIFIC_API_KEY</code> is configured; otherwise a
          realistic US school-year mock list.
        </p>
      </div>

      {isLoading ? (
        <div className="skeleton" style={{ height: 360 }} />
      ) : isError ? (
        <ErrorState title="Holiday data unavailable." onRetry={() => refetch()} />
      ) : !holidays?.length ? (
        <EmptyState title="No upcoming holidays" />
      ) : (
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {holidays.map((holiday) => (
            <li key={holiday.id} className="card" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div
                style={{
                  background: 'rgba(247,37,133,0.12)',
                  color: 'var(--warning)',
                  padding: '12px 16px',
                  borderRadius: 12,
                  textAlign: 'center',
                  minWidth: 72,
                }}
              >
                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700 }}>
                  {new Date(holiday.date).toLocaleString('default', { month: 'short' })}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, lineHeight: 1.2 }}>{new Date(holiday.date).getDate()}</div>
                <div style={{ fontSize: '0.7rem', opacity: 0.85 }}>{new Date(holiday.date).getFullYear()}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <CalendarIcon size={18} color="var(--warning)" />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{holiday.name}</h3>
                </div>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{holiday.description}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CalendarPage;
