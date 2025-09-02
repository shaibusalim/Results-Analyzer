'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileUp, Loader2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface FileUploaderProps {
  onUpload: (formData: FormData) => void;
  isLoading: boolean;
}

export default function FileUploader({ onUpload, isLoading }: FileUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setSelectedFiles(files);
    } else {
      setSelectedFiles(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedFiles) {
      alert('Please select one or more files to upload.');
      return;
    }
    const formData = new FormData();
    for (let i = 0; i < selectedFiles.length; i++) {
        formData.append('reportCards', selectedFiles[i]);
    }
    onUpload(formData);
  };

  return (
    <Card className="w-full max-w-lg text-left shadow-lg animate-fade-in">
      <CardHeader>
        <CardTitle className="text-2xl">Upload Student Report Cards</CardTitle>
        <CardDescription>Upload one or more report card images or PDFs to analyze grades.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 p-8">
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <div className="space-y-2">
            <Label htmlFor="reportCard">Report Card Files</Label>
            <Input id="reportCard" type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,application/pdf" required multiple />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isLoading || !selectedFiles}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Report Cards'
            )}
          </Button>
        </form>
        <p className="text-xs text-muted-foreground text-center">
          Alternatively, connect to your database to load live student data.
        </p>
      </CardContent>
    </Card>
  );
}
