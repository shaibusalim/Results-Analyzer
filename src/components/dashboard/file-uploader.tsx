'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileUp, Loader2 } from 'lucide-react';

interface FileUploaderProps {
  onDataLoaded: () => void;
  isLoading: boolean;
}

export default function FileUploader({ onDataLoaded, isLoading }: FileUploaderProps) {
  return (
    <Card className="w-full max-w-lg text-center shadow-lg animate-fade-in">
      <CardHeader>
        <CardTitle className="text-2xl">Upload Student Results</CardTitle>
        <CardDescription>Upload an Excel (.xlsx, .csv) or PDF file to begin analysis.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 p-8">
        <div className="p-8 bg-primary/10 rounded-full">
            <FileUp className="w-16 h-16 text-primary" />
        </div>
        <Button size="lg" onClick={onDataLoaded} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Upload File & Analyze'
          )}
        </Button>
        <p className="text-xs text-muted-foreground">This is a demo. Clicking will load mock data.</p>
      </CardContent>
    </Card>
  );
}
