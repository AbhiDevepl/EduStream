import { useQuery } from '@tanstack/react-query';
import { fetchHolidays } from '../../services/holidaysService';
import { queryKeys } from '../../lib/queryKeys';
import { Calendar } from 'lucide-react';

export const HolidaysWidget = () => {
  const { data: holidays, isLoading, isError } = useQuery({ queryKey: queryKeys.holidays, queryFn: fetchHolidays });

  return (
    <div className="card">
      <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Calendar size={20} color="var(--warning)" />
        Upcoming Holidays
      </h3>
      {isLoading ? (
        <div className="skeleton" style={{ height: '100px' }} />
      ) : isError ? (
        <p style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>Calendar data unavailable.</p>
      ) : (
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {holidays?.map(holiday => (
            <li key={holiday.id} style={{ display: 'flex', gap: '16px', alignItems: 'center', background: 'var(--bg-tertiary)', padding: '12px', borderRadius: 'var(--radius-md)' }}>
              <div style={{ background: 'rgba(247,37,133,0.1)', color: 'var(--warning)', padding: '8px', borderRadius: '8px', textAlign: 'center', minWidth: '60px' }}>
                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 700 }}>
                  {new Date(holiday.date).toLocaleString('default', { month: 'short' })}
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                  {new Date(holiday.date).getDate()}
                </div>
              </div>
              <div>
                <h4 style={{ fontWeight: 600 }}>{holiday.name}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{holiday.description}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
