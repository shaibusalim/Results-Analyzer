import { Suspense } from 'react';
import type { Student, PerformanceStats } from '@/types/student';
import StatsGrid from './dashboard/stats-grid';
import StudentRankingTable from './dashboard/student-ranking-table';
import SubjectPerformanceChart from './dashboard/subject-performance-chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import AiSummaryLoader from './dashboard/ai-summary-loader';

export default function GradeAnalyzerView({
  analysisResults,
}: {
  analysisResults: (PerformanceStats & { rankedStudents: Student[] }) | null;
}) {
  if (!analysisResults) return null;

  return (
    <div className="space-y-6">
      <StatsGrid stats={analysisResults} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <StudentRankingTable students={analysisResults.rankedStudents} />
        </div>
        <div className="space-y-6">
          <SubjectPerformanceChart data={analysisResults.subjectAverages} />
          <Suspense fallback={<AiSummarySkeleton />}>
            {/* @ts-expect-error Async Server Component */}
            <AiSummaryLoader results={analysisResults} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

const AiSummarySkeleton = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-6 w-40" />
        </CardTitle>
        <CardDescription>
          <Skeleton className="h-4 w-60" />
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[90%]" />
        <Skeleton className="h-4 w-[95%]" />
        <Skeleton className="h-4 w-[85%]" />
      </CardContent>
    </Card>
  );
  
