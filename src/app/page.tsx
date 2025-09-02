import { Suspense } from 'react';
import GradeAnalyzerDashboard from '@/components/grade-analyzer-dashboard';
import { calculateAggregateAndRank, getPerformanceStats } from '@/lib/analysis';
import AiSummaryLoader from '@/components/dashboard/ai-summary-loader';
import { AiSummarySkeleton } from '@/components/grade-analyzer-view';
import { getStudents } from '@/services/student-service';
import type { PerformanceStats, Student } from '@/types/student';

export type AnalysisResults = PerformanceStats & { rankedStudents: Student[] };

export default async function Home() {
  const students = await getStudents();

  let analysisResults: AnalysisResults | null = null;
  if (students.length > 0) {
    const studentsWithAggregatesAndRank = calculateAggregateAndRank(students);
    const performanceStats = getPerformanceStats(studentsWithAggregatesAndRank);
    analysisResults = {
      rankedStudents: studentsWithAggregatesAndRank,
      ...performanceStats,
    };
  }

  return (
    <GradeAnalyzerDashboard
      initialResults={analysisResults}
      aiSummary={
        analysisResults ? (
          <Suspense fallback={<AiSummarySkeleton />}>
            {/* @ts-expect-error Async Server Component */}
            <AiSummaryLoader results={analysisResults} />
          </Suspense>
        ) : null
      }
    />
  );
}
