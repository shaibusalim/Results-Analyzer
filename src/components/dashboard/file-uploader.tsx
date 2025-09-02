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
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [studentName, setStudentName] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedFile || !studentName) {
      alert('Please provide a student name and select a file.');
      return;
    }
    const formData = new FormData();
    formData.append('studentName', studentName);
    formData.append('reportCard', selectedFile);
    onUpload(formData);
  };

  return (
    <Card className="w-full max-w-lg text-left shadow-lg animate-fade-in">
      <CardHeader>
        <CardTitle className="text-2xl">Upload Student Report Card</CardTitle>
        <CardDescription>Upload an image of a report card to analyze grades.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 p-8">
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <div className="space-y-2">
            <Label htmlFor="studentName">Student Name</Label>
            <Input
              id="studentName"
              type="text"
              placeholder="Enter student's full name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reportCard">Report Card Image</Label>
            <Input id="reportCard" type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" required />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isLoading || !selectedFile || !studentName}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              'Analyze Report Card'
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
