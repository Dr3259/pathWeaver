// Assess module comprehension flow.

'use server';

/**
 * @fileOverview Assesses user comprehension of a learning module.
 *
 * - assessModuleComprehension - A function that assesses module comprehension.
 * - AssessModuleComprehensionInput - The input type for the assessModuleComprehension function.
 * - AssessModuleComprehensionOutput - The return type for the assessModuleComprehension function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessModuleComprehensionInputSchema = z.object({
  moduleContent: z.string().describe('The content of the learning module.'),
  userResponse: z.string().describe('The user\'s response to the assessment.'),
  assessmentType: z.enum(['quiz', 'exercise', 'problem-solving']).describe('The type of assessment performed.'),
});
export type AssessModuleComprehensionInput = z.infer<typeof AssessModuleComprehensionInputSchema>;

const AssessModuleComprehensionOutputSchema = z.object({
  isReadyToUnlockNextModule: z.boolean().describe('Whether the user is ready to unlock the next module based on their assessment.'),
  reasoning: z.string().describe('The reasoning behind the assessment result.'),
});
export type AssessModuleComprehensionOutput = z.infer<typeof AssessModuleComprehensionOutputSchema>;

export async function assessModuleComprehension(input: AssessModuleComprehensionInput): Promise<AssessModuleComprehensionOutput> {
  return assessModuleComprehensionFlow(input);
}

const assessModuleComprehensionPrompt = ai.definePrompt({
  name: 'assessModuleComprehensionPrompt',
  input: {schema: AssessModuleComprehensionInputSchema},
  output: {schema: AssessModuleComprehensionOutputSchema},
  prompt: `You are an expert educator assessing a student's comprehension of a learning module.

  Based on the module content, the user's response to the assessment, and the assessment type, determine if the user is ready to unlock the next module.

  Module Content: {{{moduleContent}}}
  User Response: {{{userResponse}}}
  Assessment Type: {{{assessmentType}}}

  Reasoning:
  Let\'s think step by step. First, analyze the module content to understand the key concepts. Then, analyze the user's response to see if they have grasped those concepts and can accurately answer the assessment question. After generating chain of thought, determine if the user is ready to proceed to the next module.

  Set isReadyToUnlockNextModule to true if the user has demonstrated sufficient understanding, otherwise set it to false. Explain the reasoning behind your determination in the reasoning field.
`,
});


const assessModuleComprehensionFlow = ai.defineFlow(
  {
    name: 'assessModuleComprehensionFlow',
    inputSchema: AssessModuleComprehensionInputSchema,
    outputSchema: AssessModuleComprehensionOutputSchema,
  },
  async input => {
    const {output} = await assessModuleComprehensionPrompt(input);
    return output!;
  }
);
