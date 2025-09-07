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
  description: z.string().describe('对该模块的详细、引人入胜的描述，可以包含代码片段和示例。'),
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
  prompt: `你是一位顶级的课程设计师和特定主题的专家。你的任务是为给定的主题创建一个极其详细、引人入胜且循序渐进的学习路径。

为以下主题生成一个课程路径：{{{topic}}}

你的输出必须遵循以下结构和原则，就像这个 Go 语言学习路径的例子一样：

**示例结构 (Go 语言):**

*   ### 阶段 1: 安装和设置 (入门第一步)
    *   **模块 1.1: 环境搭建**
        *   描述: 解释如何下载和安装 Go，配置 GOPATH 和 GOROOT，并验证安装。
    *   **模块 1.2: IDE 和工具**
        *   描述: 推荐 VS Code + Go 扩展或 GoLand，并指导用户编写并运行第一个 "Hello, World" 程序。

*   ### 阶段 2: 基础知识 (初学者阶段)
    *   **模块 2.1: 变量、常量和基本数据类型**
        *   描述: 详细介绍 int, string, bool, float64 等，以及如何使用 var 和 := 声明变量。包括代码示例。
    *   **模块 2.2: 控制结构**
        *   描述: 讲解 if/else, switch, for 循环 (Go 中唯一的循环)。使用代码片段说明。
    *   **模块 2.3: 函数与错误处理**
        *   描述: 讲解如何定义函数，多返回值，以及 Go 的核心错误处理模式 (if err != nil)。

*   ### 阶段 3: 中级主题
    *   **模块 3.1: 结构体与方法**
        *   描述: 解释如何定义 struct 和为其附加方法。
    *   **模块 3.2: 接口**
        *   描述: 解释 Go 的隐式接口实现，以及 interface{} (any) 的用法。
    *   **模块 3.3: 并发基础 - Goroutines 和 Channels**
        *   描述: 介绍 Go 的核心并发特性。展示如何用 'go' 关键字启动 goroutine，并使用 channel 进行通信。

**你的任务:**

1.  **将学习路径分为至少4个逻辑阶段** (例如：入门、基础、进阶、高级、实战项目)。
2.  **在每个阶段内，创建多个（至少3个）非常细致的模块**。每个模块只关注一个核心概念。
3.  **为每个模块制定一个清晰、有趣的标题**，并在标题前加上一个相关的 Emoji 图标。
4.  **为每个模块编写一段详细、引人入胜的描述**。如果适用，**在描述中加入简短的代码示例**来说明概念。描述应该像一位导师在亲自讲解一样，清晰易懂。
5.  确保整个课程路径逻辑连贯，从零基础开始，逐步引导学习者成为该主题的专家。总模块数至少为12个。`,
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
