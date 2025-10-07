'use server';
/**
 * @fileOverview A Genkit flow that uses AI to filter and prioritize demo requests based on business value.
 *
 * - prioritizeDemoRequests - A function that handles the prioritization of demo requests.
 * - PrioritizeDemoRequestsInput - The input type for the prioritizeDemoRequests function.
 * - PrioritizeDemoRequestsOutput - The return type for the prioritizeDemoRequests function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeDemoRequestsInputSchema = z.object({
  name: z.string().describe('Name of the person requesting a demo.'),
  email: z.string().email().describe('Email address of the person requesting a demo.'),
  propertyName: z.string().describe('Name of the property requesting a demo.'),
  roomsCount: z.string().describe('Number of rooms in the property (as a string).'),
  currentSystems: z.string().describe('Current systems used by the property (free text).'),
  preferredDateTime: z.string().describe('Preferred date and time for the demo.'),
  notes: z.string().describe('Additional notes from the person requesting a demo.'),
});
export type PrioritizeDemoRequestsInput = z.infer<typeof PrioritizeDemoRequestsInputSchema>;

const PrioritizeDemoRequestsOutputSchema = z.object({
  priorityScore: z.number().describe('A score indicating the business value of the demo request (higher is better).'),
  reason: z.string().describe('The reason for the assigned priority score.'),
  isQualified: z.boolean().describe('Whether the request qualifies for a demo based on the information provided.'),
});
export type PrioritizeDemoRequestsOutput = z.infer<typeof PrioritizeDemoRequestsOutputSchema>;

export async function prioritizeDemoRequests(input: PrioritizeDemoRequestsInput): Promise<PrioritizeDemoRequestsOutput> {
  return prioritizeDemoRequestsFlow(input);
}

const prioritizeDemoRequestsPrompt = ai.definePrompt({
  name: 'prioritizeDemoRequestsPrompt',
  input: {schema: PrioritizeDemoRequestsInputSchema},
  output: {schema: PrioritizeDemoRequestsOutputSchema},
  prompt: `You are an AI assistant that helps prioritize demo requests for a hotel management system (HMS).

  Analyze the following information about a demo request and determine its business value.
  Assign a priority score between 1 and 10 (higher is better). Provide a reason for the assigned score.
  Also, determine if the request qualifies for a demo based on the information provided.

  Name: {{{name}}}
  Email: {{{email}}}
  Property Name: {{{propertyName}}}
  Rooms Count: {{{roomsCount}}}
  Current Systems: {{{currentSystems}}}
  Preferred Date/Time: {{{preferredDateTime}}}
  Notes: {{{notes}}}

  Respond with a JSON object that contains the priority score, reason, and isQualified flag.
  Ensure that the priority score is between 1 and 10.
`,
});

const prioritizeDemoRequestsFlow = ai.defineFlow(
  {
    name: 'prioritizeDemoRequestsFlow',
    inputSchema: PrioritizeDemoRequestsInputSchema,
    outputSchema: PrioritizeDemoRequestsOutputSchema,
  },
  async input => {
    const {output} = await prioritizeDemoRequestsPrompt(input);
    return output!;
  }
);
