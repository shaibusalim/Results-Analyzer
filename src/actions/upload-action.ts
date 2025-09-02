'use server';

import { analyzeReportCard } from '@/ai/flows/analyze-report-card';
import type { Student } from '@/types/student';

function fileToDataURI(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    // This will run in a server environment, but the API is browser-based.
    // We need to convert the file to a buffer and then to a data URI.
    file.arrayBuffer().then(buffer => {
        const base64 = Buffer.from(buffer).toString('base64');
        resolve(`data:${file.type};base64,${base64}`);
    })

  });
}

export async function uploadAndAnalyze(formData: FormData): Promise<Student | null> {
  const studentName = formData.get('studentName') as string;
  const reportCardFile = formData.get('reportCard') as File;

  if (!studentName || !reportCardFile) {
    throw new Error('Student name and report card file are required.');
  }

  const photoDataUri = await fileToDataURI(reportCardFile);

  const analysis = await analyzeReportCard({ studentName, photoDataUri });

  if (!analysis.isReportCard) {
    throw new Error('The uploaded image does not appear to be a report card.');
  }

  // Convert the AI output to the Student data structure
  const student: Student = {
    id: new Date().toISOString(), // Use a temporary ID
    name: analysis.studentName,
    indexNumber: 'N/A', // Not available from this analysis
    results: analysis.grades,
  };

  return student;
}
