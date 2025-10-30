'use server';

/**
 * @fileOverview Generates a summary of a student's academic performance, highlighting strengths and weaknesses.
 *
 * - generateStudentPerformanceSummary - A function that generates the student performance summary.
 * - GenerateStudentPerformanceSummaryInput - The input type for the generateStudentPerformanceSummary function.
 * - GenerateStudentPerformanceSummaryOutput - The return type for the generateStudentPerformanceSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStudentPerformanceSummaryInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  studentId: z.string().describe('The unique identifier for the student.'),
  academicYear: z.string().describe('The academic year for the performance summary.'),
  subjects: z.array(z.string()).describe('A list of subjects the student is enrolled in.'),
  marks: z.record(z.string(), z.object({
    internal: z.number().describe('Internal marks for the subject.'),
    external: z.number().describe('External marks for the subject.'),
  })).describe('A record of marks for each subject, with internal and external components.'),
  attendancePercentage: z.number().describe('The student attendance percentage.'),
});

export type GenerateStudentPerformanceSummaryInput = z.infer<typeof GenerateStudentPerformanceSummaryInputSchema>;

const GenerateStudentPerformanceSummaryOutputSchema = z.object({
  summary: z.string().describe('A detailed summary of the student\'s performance, highlighting strengths and weaknesses.'),
});

export type GenerateStudentPerformanceSummaryOutput = z.infer<typeof GenerateStudentPerformanceSummaryOutputSchema>;

export async function generateStudentPerformanceSummary(input: GenerateStudentPerformanceSummaryInput): Promise<GenerateStudentPerformanceSummaryOutput> {
  return generateStudentPerformanceSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudentPerformanceSummaryPrompt',
  input: {schema: GenerateStudentPerformanceSummaryInputSchema},
  output: {schema: GenerateStudentPerformanceSummaryOutputSchema},
  prompt: `You are an AI assistant that helps teachers understand student performance.

  Generate a summary of the student's performance across all subjects, highlighting their strengths and weaknesses, so the teacher can quickly understand their overall academic standing and tailor their teaching approach.
  Consider the student's marks in each subject (internal and external), their attendance percentage, and the subjects they are enrolled in.
  Student Name: {{{studentName}}}
  Student ID: {{{studentId}}}
  Academic Year: {{{academicYear}}}
  Subjects: {{#each subjects}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Marks: {{JSONstringify marks}}
  Attendance Percentage: {{{attendancePercentage}}}
  \n\n  Summary:`,
});

const generateStudentPerformanceSummaryFlow = ai.defineFlow(
  {
    name: 'generateStudentPerformanceSummaryFlow',
    inputSchema: GenerateStudentPerformanceSummaryInputSchema,
    outputSchema: GenerateStudentPerformanceSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
