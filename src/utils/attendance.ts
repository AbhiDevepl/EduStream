/**
 * Weighted Attendance Formula Calculation
 * Weighted Attendance = (Σ(Present × Weight) / Σ(Total × Weight)) × 100
 */
export const calculateWeightedAttendance = (
  records: { present: number; total: number; weight: number }[]
): number => {
  if (!records || records.length === 0) return 0;

  let totalPresentWeighted = 0;
  let totalWeighted = 0;

  records.forEach((record) => {
    totalPresentWeighted += record.present * record.weight;
    totalWeighted += record.total * record.weight;
  });

  if (totalWeighted === 0) return 0;

  return (totalPresentWeighted / totalWeighted) * 100;
};
