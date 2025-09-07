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
  description: z.string().describe('对该模块的详细描述，格式为一系列的项目符号点。'),
});

const StageSchema = z.object({
  title: z.string().describe('The title of the learning stage.'),
  modules: z.array(ModuleSchema).describe('A list of modules within this stage.'),
});

const GenerateCurriculumPathOutputSchema = z.object({
  stages: z
    .array(StageSchema)
    .describe(
      'A list of sequentially arranged learning stages for the given topic.'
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
  prompt: `你是一位顶级的课程设计师和特定主题的专家。你的任务是为给定的主题创建一个极其详细、引人入胜且循序渐进的学习路径。

为以下主题生成一个课程路径：{{{topic}}}

你的输出必须遵循以下结构和原则，就像这个 Go 语言学习路径的例子一样：

**示例结构 (Go 语言):**

*   ### 阶段 1: 安装和设置 (入门第一步)
    *   **模块 1.1: 环境搭建**
        *   描述:
            *   解释如何下载和安装 Go。
            *   配置 GOPATH 和 GOROOT。
            *   验证安装。
    *   **模块 1.2: IDE 和工具**
        *   描述:
            *   推荐 VS Code + Go 扩展或 GoLand。
            *   指导用户编写并运行第一个 "Hello, World" 程序。

*   ### 阶段 2: 基础知识 (初学者阶段)
    *   **模块 2.1: 变量、常量和基本数据类型**
        *   描述:
            *   详细介绍 int, string, bool, float64 等。
            *   如何使用 var 和 := 声明变量。
            *   包括代码示例。
              \`\`\`go
              var age int = 25
              name := "Alice"
              \`\`\`

**你的任务:**

1.  **将学习路径分为至少4个逻辑阶段** (例如：入门、基础、进阶、高级、实战项目)。
2.  **在每个阶段内，创建多个（至少3个）非常细致的模块**。每个模块只关注一个核心概念。
3.  **为每个模块制定一个清晰、有趣的标题**，并在标题前加上一个相关的 Emoji 图标。
4.  **为每个模块编写一段详细的描述，并将其格式化为无序列表（项目符号点）。**
5.  **重要：如果适用，在描述中加入简短的代码示例来说明概念。所有代码示例都必须用 Markdown 代码块（例如 \`\`\`go ... \`\`\`）包裹起来，以便进行正确的格式化。**
6.  确保整个课程路径逻辑连贯，从零基础开始，逐步引导学习者成为该主题的专家。总模块数至少为12个。`,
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

