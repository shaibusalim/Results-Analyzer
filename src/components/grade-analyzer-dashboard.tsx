'use client';

import { useState, useMemo } from 'react';
import type { Student, PerformanceStats } from '@/types/student';
import { calculateAggregateAndRank, getPerformanceStats } from '@/lib/analysis';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Download, FileUp, Loader2 } from 'lucide-react';
import FileUploader from './dashboard/file-uploader';
import GradeAnalyzerView from './grade-analyzer-view';

export type AnalysisResults = PerformanceStats & { rankedStudents: Student[] };

export default function GradeAnalyzerDashboard({
  initialResults,
  aiSummary,
}: {
  initialResults: AnalysisResults | null;
  aiSummary: React.ReactNode;
}) {
  const [analysisResults, setAnalysisResults] = useState(initialResults);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleDataLoaded = (students: Student[]) => {
    setIsLoading(true);
    // This is now a local calculation, so it should be fast.
    // The timeout is removed.
    const studentsWithAggregatesAndRank = calculateAggregateAndRank(students);
    const performanceStats = getPerformanceStats(studentsWithAggregatesAndRank);
    setAnalysisResults({
      rankedStudents: studentsWithAggregatesAndRank,
      ...performanceStats,
    });
    setIsLoading(false);
    toast({
      title: 'Success!',
      description: 'Student results have been uploaded and analyzed.',
    });
  };

  const handleExport = () => {
    toast({
      title: 'Export Queued',
      description: 'Your results are being prepared for download.',
    });
  };

  const handleReset = () => {
    setAnalysisResults(null);
  };

  // The logic for file uploading and processing would go here
  // For now, we will simulate it. A real implementation would
  // involve parsing the uploaded file.
  const handleFileUpload = () => {
    // This would be replaced with actual file processing logic
    // that returns a Student[] array.
    // For the demo, we are showing an empty uploader.
    setIsLoading(true);
    setTimeout(() => {
        // In a real app, you'd parse the file here and call handleDataLoaded
        toast({
            variant: 'destructive',
            title: 'File Upload Not Implemented',
            description: 'This is a demo. File parsing needs to be implemented.',
        });
        setIsLoading(false);
    }, 1000)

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
            <FileUploader onDataLoaded={handleFileUpload} isLoading={isLoading} />
          </div>
        ) : (
          <GradeAnalyzerView analysisResults={analysisResults}>
            {aiSummary}
          </GradeAnalyzerView>
        )}
      </main>
    </div>
  );
}
