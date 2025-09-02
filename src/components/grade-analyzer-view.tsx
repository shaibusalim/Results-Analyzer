'use client';

import type { Student, PerformanceStats } from '@/types/student';
import StatsGrid from './dashboard/stats-grid';
import StudentRankingTable from './dashboard/student-ranking-table';
import SubjectPerformanceChart from './dashboard/subject-performance-chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { Button } from './ui/button';
import Link from 'next/link';
import { Users } from 'lucide-react';

export default function GradeAnalyzerView({
  analysisResults,
  children,
}: {
  analysisResults: (PerformanceStats & { rankedStudents: Student[] }) | null;
  children: React.ReactNode;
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
          {children}
           <Card>
            <CardHeader>
              <CardTitle>Detailed View</CardTitle>
              <CardDescription>
                View a detailed breakdown of all student results.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/students">
                  <Users />
                  View All Students
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export const AiSummarySkeleton = () => (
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
