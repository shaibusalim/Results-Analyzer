'use client';

import { useEffect, useState } from 'react';
import type { Student } from '@/types/student';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Download, FileUp } from 'lucide-react';
import FileUploader from './dashboard/file-uploader';
import { uploadAndAnalyze } from '@/actions/upload-action';
import { useRouter } from 'next/navigation';
import type { AnalysisResults } from '@/app/page';
import GradeAnalyzerView from './grade-analyzer-view';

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
  const router = useRouter();

  useEffect(() => {
    setAnalysisResults(initialResults);
  }, [initialResults]);

  const handleDataLoaded = (students: Student[]) => {
    setIsLoading(false);
    toast({
      title: 'Success!',
      description: `Analyzed and saved ${students.length} student result(s).`,
    });
    // Refresh the page to show the new data from the database
    router.refresh();
  };

  const handleExport = () => {
    toast({
      title: 'Export Queued',
      description: 'Your results are being prepared for download.',
    });
  };

  const handleReset = () => {
    // In a real app this might clear the DB or part of it
    // For now, it just resets the view, but data is persisted
    setAnalysisResults(null);
    router.refresh(); // Go back to uploader
  };

  const handleFileUpload = async (formData: FormData) => {
    setIsLoading(true);
    try {
      const students = await uploadAndAnalyze(formData);
      if (students && students.length > 0) {
        handleDataLoaded(students);
      } else {
        throw new Error('Analysis failed to return any student data.');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: (error as Error).message || 'Could not analyze the uploaded file(s).',
      });
      setIsLoading(false);
    }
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
            <FileUploader onUpload={handleFileUpload} isLoading={isLoading} />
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
