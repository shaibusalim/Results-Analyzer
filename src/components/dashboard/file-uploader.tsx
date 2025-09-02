'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileUp, Loader2 } from 'lucide-react';
import { useRef } from 'react';

interface FileUploaderProps {
  onDataLoaded: () => void;
  isLoading: boolean;
}

export default function FileUploader({ onDataLoaded, isLoading }: FileUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    // In a real app, you would trigger the file input.
    // Since this is a demo, we directly call onDataLoaded.
    onDataLoaded();
    // fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Here you would parse the file and then call onDataLoaded with the parsed data
      console.log('File selected:', file.name);
      onDataLoaded();
    }
  };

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
        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".xlsx,.csv,.pdf" />
        <Button size="lg" onClick={handleUploadClick} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Upload File & Analyze'
          )}
        </Button>
        <p className="text-xs text-muted-foreground">Connect to your database to load live data.</p>
      </CardContent>
    </Card>
  );
}
