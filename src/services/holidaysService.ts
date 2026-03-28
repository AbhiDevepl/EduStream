import type { Holiday } from '../types';
import { fetchClient } from './apiClient';
import { MOCK_HOLIDAYS } from './mockData';

type CalendarificResponse = {
  meta?: { code?: number };
  response?: {
    holidays?: Array<{
      name: string;
      description?: string;
      date?: { iso?: string };
    }>;
  };
};

type HolidayRaw = NonNullable<NonNullable<CalendarificResponse['response']>['holidays']>[number];

function normalizeHoliday(h: HolidayRaw, index: number): Holiday {
  const iso = h.date?.iso ?? new Date().toISOString().slice(0, 10);
  return {
    id: `cal-${index}-${iso}`,
    name: h.name,
    date: iso,
    description: h.description ?? 'Holiday',
  };
}

/**
 * Prefers Calendarific when `VITE_CALENDARIFIC_API_KEY` is set (US school year); otherwise mock slate.
 */
export async function fetchHolidays(): Promise<Holiday[]> {
  const key = import.meta.env.VITE_CALENDARIFIC_API_KEY;
  if (!key) {
    return MOCK_HOLIDAYS;
  }

  try {
    const year = new Date().getFullYear();
    const url = `https://calendarific.com/api/v2/holidays?api_key=${encodeURIComponent(key)}&country=US&year=${year}`;
    const data = await fetchClient<CalendarificResponse>(url);
    const list = data.response?.holidays;
    if (list?.length) {
      const upcoming = list
        .filter((h) => h.date?.iso && h.date.iso >= new Date().toISOString().slice(0, 10))
        .slice(0, 12);
      const source = upcoming.length ? upcoming : list.slice(0, 12);
      return source.map((h, i) => normalizeHoliday(h, i));
    }
  } catch {
    /* mock */
  }

  return MOCK_HOLIDAYS;
}
