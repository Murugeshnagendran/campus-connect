// src/ai/flows/identify-at-risk-students.ts
'use server';
/**
 * @fileOverview An AI agent to identify at-risk students based on their academic performance and attendance.
 *
 * - identifyAtRiskStudents - A function that identifies students at risk.
 * - IdentifyAtRiskStudentsInput - The input type for the identifyAtRiskStudents function.
 * - IdentifyAtRiskStudentsOutput - The return type for the identifyAtRiskStudents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyAtRiskStudentsInputSchema = z.object({
  studentRecords: z.string().describe('JSON stringified array of student records, each containing name, roll number, grades for each subject, and attendance percentage.'),
});
export type IdentifyAtRiskStudentsInput = z.infer<typeof IdentifyAtRiskStudentsInputSchema>;

const IdentifyAtRiskStudentsOutputSchema = z.object({
  atRiskStudents: z.array(z.object({
    name: z.string().describe('The name of the at-risk student.'),
    rollNumber: z.string().describe('The roll number of the at-risk student.'),
    reason: z.string().describe('The reason why the student is considered at-risk.'),
  })).describe('An array of at-risk students with their names, roll numbers, and reasons for being at-risk.'),
});
export type IdentifyAtRiskStudentsOutput = z.infer<typeof IdentifyAtRiskStudentsOutputSchema>;

export async function identifyAtRiskStudents(input: IdentifyAtRiskStudentsInput): Promise<IdentifyAtRiskStudentsOutput> {
  return identifyAtRiskStudentsFlow(input);
}

const identifyAtRiskStudentsPrompt = ai.definePrompt({
  name: 'identifyAtRiskStudentsPrompt',
  input: {schema: IdentifyAtRiskStudentsInputSchema},
  output: {schema: IdentifyAtRiskStudentsOutputSchema},
  prompt: `You are an AI assistant that helps teachers identify students who are at risk of failing or underperforming.

  Analyze the provided student records and identify students who are at risk based on their grades and attendance.
  Consider students with low grades (below 60) or low attendance (below 75%) as at-risk.
  Explain the reason why each student is considered at-risk.

  Student Records:
  {{studentRecords}}

  Output the at-risk students in the following JSON format:
  {
    "atRiskStudents": [
      {
        "name": "Student Name",
        "rollNumber": "Student Roll Number",
        "reason": "Reason for being at-risk"
      }
    ]
  }`,
});

const identifyAtRiskStudentsFlow = ai.defineFlow(
  {
    name: 'identifyAtRiskStudentsFlow',
    inputSchema: IdentifyAtRiskStudentsInputSchema,
    outputSchema: IdentifyAtRiskStudentsOutputSchema,
  },
  async input => {
    try {
      const {output} = await identifyAtRiskStudentsPrompt(input);
      return output!;
    } catch (error) {
      console.error('Error in identifyAtRiskStudentsFlow:', error);
      throw error;
    }
  }
);
