'use server';
/**
 * @fileOverview An AI flow to analyze a student's report card image.
 *
 * - analyzeReportCard - A function that handles the report card analysis.
 */

import {ai} from '@/ai/genkit';
import {
  ReportCardInputSchema,
  ReportCardOutputSchema,
  type ReportCardInput,
  type ReportCardOutput
} from '@/ai/schema/report-card-schema';


export async function analyzeReportCard(input: ReportCardInput): Promise<ReportCardOutput> {
  return analyzeReportCardFlow(input);
}

const reportCardPrompt = ai.definePrompt({
  name: 'reportCardPrompt',
  input: {schema: ReportCardInputSchema},
  output: {schema: ReportCardOutputSchema},
  prompt: `You are an expert at reading and interpreting student report cards from Ghana (BECE).
  Your task is to analyze the provided image of a report card for the student named {{{studentName}}}.

  First, verify that the image is indeed a student report card.
  
  If it is a report card, extract the following information:
  1. The student's name. Confirm it matches the provided name.
  2. A list of all subjects and their corresponding numerical grades. BECE grades range from 1 (best) to 9 (worst).

  If the image is not a report card, or if the information cannot be extracted, set the isReportCard flag to false.

  Image to analyze is below:
  {{media url=photoDataUri}}
  `,
});

const analyzeReportCardFlow = ai.defineFlow(
  {
    name: 'analyzeReportCardFlow',
    inputSchema: ReportCardInputSchema,
    outputSchema: ReportCardOutputSchema,
  },
  async input => {
    const {output} = await reportCardPrompt(input);
    return output!;
  }
);
