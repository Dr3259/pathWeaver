// src/ai/flows/generate-curriculum-path.ts
'use server';

/**
 * @fileOverview Generates a curriculum path for a given topic.
 *
 * - generateCurriculumPath - A function that generates the curriculum path.
 * - GenerateCurriculumPathInput - The input type for the generateCurriculumPath function.
 * - GenerateCurriculumPathOutput - The return type for the generateCurriculumPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCurriculumPathInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate a curriculum path.'),
});
export type GenerateCurriculumPathInput = z.infer<typeof GenerateCurriculumPathInputSchema>;

const GenerateCurriculumPathOutputSchema = z.object({
  modules: z
    .array(z.string())
    .describe(
      'A list of sequentially arranged learning modules for the given topic.'
    ),
});
export type GenerateCurriculumPathOutput = z.infer<typeof GenerateCurriculumPathOutputSchema>;

export async function generateCurriculumPath(
  input: GenerateCurriculumPathInput
): Promise<GenerateCurriculumPathOutput> {
  return generateCurriculumPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCurriculumPathPrompt',
  input: {schema: GenerateCurriculumPathInputSchema},
  output: {schema: GenerateCurriculumPathOutputSchema},
  prompt: `你是一位专业的课程设计师。请为以下主题生成一个包含顺序排列的学习模块的课程路径：{{{topic}}}。课程路径应该是一个模块列表，通过依次学习这些模块可以深入理解该主题。请返回模块列表。确保每个模块都是必不可少的，并且建立在先前模块的基础上。请直接用中文模块名称数组进行回应。

模块:`, 
});

const generateCurriculumPathFlow = ai.defineFlow(
  {
    name: 'generateCurriculumPathFlow',
    inputSchema: GenerateCurriculumPathInputSchema,
    outputSchema: GenerateCurriculumPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
