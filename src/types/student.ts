import type { getPerformanceStats } from '@/lib/analysis';

export type SubjectGrade = {
  subject: string;
  grade: number; // BECE grades are 1 (best) to 9 (worst)
};

export type Student = {
  id: string; // This will be the MongoDB ObjectId as a string
  name: string;
  indexNumber: string;
  results: SubjectGrade[];
  aggregate?: number;
  rank?: number;
};

export type PerformanceStats = ReturnType<typeof getPerformanceStats>;
