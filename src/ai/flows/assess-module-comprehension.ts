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
  prompt: `你是一位专业的教育家，正在评估学生对一个学习模块的理解程度。

  根据模块内容、用户对评估的回答以及评估类型，判断用户是否准备好解锁下一个模块。请用中文回答。

  模块内容: {{{moduleContent}}}
  用户回答: {{{userResponse}}}
  评估类型: {{{assessmentType}}}

  推理:
  让我们一步一步来思考。首先，分析模块内容以理解关键概念。然后，分析用户的回答，看他们是否掌握了这些概念，并能准确地回答评估问题。在生成思考链之后，判断用户是否准备好进入下一个模块。

  如果用户表现出足够的理解，则将 isReadyToUnlockNextModule 设置为 true，否则设置为 false。在 "reasoning" 字段中解释你的判断理由。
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
