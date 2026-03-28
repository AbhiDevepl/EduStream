import type { Student } from '../types';

export const GRADE_ORDER = ['9th Grade', '10th Grade', '11th Grade', '12th Grade'] as const;

export type GradeLabel = (typeof GRADE_ORDER)[number];

export interface GradeDistributionRow {
  name: string;
  students: number;
}

export interface GpaBucketRow {
  name: string;
  count: number;
  fill: string;
}

const GPA_BUCKETS: { name: string; min: number; max: number; fill: string }[] = [
  { name: '< 2.5', min: 0, max: 2.5, fill: '#ef233c' },
  { name: '2.5 – 2.99', min: 2.5, max: 3, fill: '#f72585' },
  { name: '3.0 – 3.49', min: 3, max: 3.5, fill: '#ffb703' },
  { name: '3.5 – 4.0', min: 3.5, max: 4.01, fill: '#4cc9f0' },
];

/** Single-pass aggregation for large student lists (O(n)). */
export function aggregateStudentAnalytics(students: Student[]) {
  const gradeCounts: Record<string, number> = Object.fromEntries(GRADE_ORDER.map((g) => [g, 0]));
  const gpaBuckets = GPA_BUCKETS.map((b) => ({ ...b, count: 0 }));

  const countryCounts = new Map<string, number>();

  for (const s of students) {
    if (gradeCounts[s.grade] !== undefined) {
      gradeCounts[s.grade] += 1;
    }
    for (const b of gpaBuckets) {
      if (s.gpa >= b.min && s.gpa < b.max) {
        b.count += 1;
        break;
      }
    }
    countryCounts.set(s.country, (countryCounts.get(s.country) ?? 0) + 1);
  }

  const gradeDistribution: GradeDistributionRow[] = GRADE_ORDER.map((g) => ({
    name: g,
    students: gradeCounts[g] ?? 0,
  }));

  const gpaBreakdown: GpaBucketRow[] = gpaBuckets.map(({ name, count, fill }) => ({
    name,
    count,
    fill,
  }));

  const countryTop = [...countryCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([country, count]) => ({ country, count }));

  const gpaSum = students.reduce((acc, s) => acc + s.gpa, 0);
  const meanGpa = students.length ? gpaSum / students.length : 0;

  return {
    gradeDistribution,
    gpaBreakdown,
    countryTop,
    meanGpa,
    total: students.length,
  };
}

/**
 * Derives cohort-level attendance records from enrollment counts for the weighted formula.
 * Each grade uses a stable synthetic rate so the dashboard does not flicker on re-render.
 */
export function attendanceRecordsFromGradeCounts(
  gradeDistribution: GradeDistributionRow[],
): { present: number; total: number; weight: number }[] {
  return gradeDistribution.map((row, index) => {
    const n = row.students;
    if (n === 0) {
      return { present: 0, total: 1, weight: 0.001 };
    }
    // Stable pseudo-rate from grade index (honors / AP weight increases with upper grades)
    const baseRate = 0.88 + index * 0.02;
    const schoolDays = 180;
    const total = n * schoolDays;
    const present = Math.round(total * Math.min(0.97, baseRate + 0.05));
    const weight = 1 + index * 0.15;
    return { present, total, weight };
  });
}
