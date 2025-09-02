/**
 * @fileOverview Defines the data schemas and types for report card analysis.
 */
import {z} from 'genkit';

const SubjectGradeSchema = z.object({
    subject: z.string().describe('The name of the subject.'),
    grade: z.number().describe('The numeric grade for the subject (from 1 to 9).'),
});

export const ReportCardInputSchema = z.object({
  studentName: z.string().describe("The full name of the student."),
  photoDataUri: z
    .string()
    .describe(
      "A photo of the report card, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ReportCardInput = z.infer<typeof ReportCardInputSchema>;

export const ReportCardOutputSchema = z.object({
  isReportCard: z.boolean().describe('Whether the image appears to be a student report card.'),
  studentName: z.string().describe("The student's name as it appears on the report card."),
  grades: z.array(SubjectGradeSchema).describe("An array of the student's subjects and their corresponding grades."),
});
export type ReportCardOutput = z.infer<typeof ReportCardOutputSchema>;
