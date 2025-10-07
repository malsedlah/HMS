'use server';

import { z } from 'zod';
import { prioritizeDemoRequests, type PrioritizeDemoRequestsInput } from '@/ai/flows/prioritize-demo-requests';

const demoRequestSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  propertyName: z.string(),
  roomsCount: z.string(),
  currentSystems: z.string().optional(),
  preferredDateTime: z.string(),
  notes: z.string().optional(),
});

export async function submitDemoRequest(input: unknown): Promise<{ success: boolean, error?: string }> {
  const validationResult = demoRequestSchema.safeParse(input);

  if (!validationResult.success) {
    console.error('Invalid input for demo request:', validationResult.error.flatten());
    return { success: false, error: 'Invalid form data.' };
  }
  
  const data = validationResult.data as PrioritizeDemoRequestsInput;

  try {
    // The AI flow is called here. The output contains priority information
    // that would be used internally (e.g., saved to a CRM, sent to Slack).
    // For this example, we'll just log it to the server console.
    const result = await prioritizeDemoRequests(data);
    
    console.log('AI Prioritization Result:', result);
    
    // In a real application, you would now:
    // 1. Save the demo request and the AI's analysis to your database.
    // 2. Send a notification to the sales team (e.g., via email or Slack).
    // 3. Send a confirmation email to the user.

    return { success: true };
  } catch (error) {
    console.error('Error in AI prioritization flow:', error);
    return { success: false, error: 'Failed to process the request due to a server error.' };
  }
}
