/** Centralized TanStack Query keys — enables targeted invalidation and deduping. */
export const queryKeys = {
  students: (count: number) => ['students', count] as const,
  studentsAnalytics: (sampleSize: number) => ['students', 'analytics', sampleSize] as const,
  teachers: ['teachers'] as const,
  demographics: ['demographics'] as const,
  news: ['news'] as const,
  holidays: ['holidays'] as const,
  library: (q: string, limit: number) => ['library', q, limit] as const,
} as const;
