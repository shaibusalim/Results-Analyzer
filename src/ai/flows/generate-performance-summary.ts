'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary of student performance based on uploaded results.
 *
 * The flow takes in student performance data and uses a generative AI model to create a summary highlighting key trends and areas for improvement.
 *
 * @exports generatePerformanceSummary - A function that triggers the performance summary generation flow.
 * @exports PerformanceSummaryInput - The input type for the generatePerformanceSummary function.
 * @exports PerformanceSummaryOutput - The output type for the generatePerformanceSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PerformanceSummaryInputSchema = z.object({
  resultsSummary: z.string().describe('A summary of student results, including metrics like average scores, pass/fail rates, and top students.'),
  topFiveStudents: z.string().describe('A list of the top five performing students.'),
  weakestSubjects: z.string().describe('A list of the weakest performing subjects.'),
});
export type PerformanceSummaryInput = z.infer<typeof PerformanceSummaryInputSchema>;

const PerformanceSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of student performance, highlighting key trends and areas for improvement.'),
});
export type PerformanceSummaryOutput = z.infer<typeof PerformanceSummaryOutputSchema>;

export async function generatePerformanceSummary(input: PerformanceSummaryInput): Promise<PerformanceSummaryOutput> {
  return generatePerformanceSummaryFlow(input);
}

const performanceSummaryPrompt = ai.definePrompt({
  name: 'performanceSummaryPrompt',
  input: {schema: PerformanceSummaryInputSchema},
  output: {schema: PerformanceSummaryOutputSchema},
  prompt: `You are an AI assistant helping a teacher understand their students' performance.

  Based on the following summary of student results, generate a concise summary highlighting key trends and areas for improvement. Focus on providing actionable insights for the teacher.

  Results Summary: {{{resultsSummary}}}
  Top 5 Students: {{{topFiveStudents}}}
  Weakest Subjects: {{{weakestSubjects}}}

  Summary:`, 
});

const generatePerformanceSummaryFlow = ai.defineFlow(
  {
    name: 'generatePerformanceSummaryFlow',
    inputSchema: PerformanceSummaryInputSchema,
    outputSchema: PerformanceSummaryOutputSchema,
  },
  async input => {
    const {output} = await performanceSummaryPrompt(input);
    return output!;
  }
);
