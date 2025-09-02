'use server';

import { analyzeReportCard } from '@/ai/flows/analyze-report-card';
import type { Student } from '@/types/student';

async function fileToDataURI(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const base64 = buffer.toString('base64');
  return `data:${file.type};base64,${base64}`;
}


export async function uploadAndAnalyze(formData: FormData): Promise<Student[]> {
  const reportCardFiles = formData.getAll('reportCards') as File[];

  if (!reportCardFiles || reportCardFiles.length === 0) {
    throw new Error('No report card files were uploaded.');
  }

  const studentsToInsert: Omit<Student, 'id'>[] = [];

  for (const file of reportCardFiles) {
    try {
      const photoDataUri = await fileToDataURI(file);
      const analysis = await analyzeReportCard({ photoDataUri });
  
      if (!analysis.isReportCard) {
        console.warn(`Skipping file ${file.name} as it was not identified as a report card.`);
        continue;
      }
  
      // Convert the AI output to the Student data structure
      const student: Omit<Student, 'id'> = {
        name: analysis.studentName,
        indexNumber: 'N/A', // Not available from this analysis
        results: analysis.grades,
      };
      studentsToInsert.push(student);
    } catch(error) {
        console.error(`Failed to analyze file ${file.name}:`, error);
        // Optionally, you could collect these errors and show them to the user
    }
  }

  if (studentsToInsert.length === 0) {
      throw new Error('None of the uploaded files could be analyzed as report cards.');
  }

  // Return students with a temporary ID
  return studentsToInsert.map((s, i) => ({...s, id: `temp-${i}`}));
}
