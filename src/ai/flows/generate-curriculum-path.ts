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

const ModuleSchema = z.object({
  title: z.string().describe('模块的标题，以一个相关的 Emoji 图标开头。'),
  description: z.string().describe('对该模块的详细、引人入胜的描述。'),
});

const GenerateCurriculumPathOutputSchema = z.object({
  modules: z
    .array(ModuleSchema)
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
  prompt: `你是一位专业的课程设计师，擅长将复杂的主题分解为易于理解且引人入胜的学习模块。为以下主题生成一个课程路径：{{{topic}}}。

你需要创建一个详细且循序渐进的模块列表，确保每个模块都只关注一个核心概念。目标是创建一个包含至少8个精细模块的路径，引导学习者从零基础逐步深入理解该主题。

对于每个模块：
1.  **想一个有趣且富有创意的标题**，并在标题前加上一个相关的 Emoji 图标。
2.  **写一段引人入胜的描述**，激发学习者的好奇心，并概述他们将学到的内容。

请确保模块划分非常细致，内容有趣。`,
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
