'use client';

import { useState, useMemo, Suspense } from 'react';
import type { Student, PerformanceStats } from '@/types/student';
import { mockStudentData } from '@/data/mock-data';
import { calculateAggregateAndRank, getPerformanceStats } from '@/lib/analysis';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Download, FileUp } from 'lucide-react';
import FileUploader from './dashboard/file-uploader';
import GradeAnalyzerView, { AiSummarySkeleton } from './grade-analyzer-view';
import AiSummaryLoader from './dashboard/ai-summary-loader';

export type AnalysisResults = PerformanceStats & { rankedStudents: Student[] };

export default function GradeAnalyzerDashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleDataLoaded = () => {
    setIsLoading(true);
    // Simulate network and processing time
    setTimeout(() => {
      setStudents(mockStudentData);
      setIsLoading(false);
      toast({
        title: 'Success!',
        description: 'Student results have been uploaded and analyzed.',
      });
    }, 1500);
  };

  const analysisResults: AnalysisResults | null = useMemo(() => {
    if (students.length === 0) return null;
    const studentsWithAggregatesAndRank = calculateAggregateAndRank(students);
    const performanceStats = getPerformanceStats(studentsWithAggregatesAndRank);
    return {
      rankedStudents: studentsWithAggregatesAndRank,
      ...performanceStats,
    };
  }, [students]);

  const handleExport = () => {
    toast({
      title: 'Export Queued',
      description: 'Your results are being prepared for download.',
    });
  };

  const handleReset = () => {
    setStudents([]);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-primary">Grade Analyzer</h1>
            {analysisResults && (
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleReset}>
                  <FileUp />
                  New Upload
                </Button>
                <Button onClick={handleExport}>
                  <Download />
                  Export to Excel
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto p-4 sm:p-6 lg:p-8">
        {!analysisResults ? (
          <div className="flex items-center justify-center h-[calc(100vh-15rem)]">
            <FileUploader onDataLoaded={handleDataLoaded} isLoading={isLoading} />
          </div>
        ) : (
          <GradeAnalyzerView analysisResults={analysisResults}>
            <Suspense fallback={<AiSummarySkeleton />}>
              {/* @ts-expect-error Async Server Component */}
              <AiSummaryLoader results={analysisResults} />
            </Suspense>
          </GradeAnalyzerView>
        )}
      </main>
    </div>
  );
}
