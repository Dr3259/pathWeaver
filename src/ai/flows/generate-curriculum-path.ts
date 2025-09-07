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
import {stream} from 'genkit/stream';
import {z} from 'genkit';

const GenerateCurriculumPathInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate a curriculum path.'),
});
export type GenerateCurriculumPathInput = z.infer<typeof GenerateCurriculumPathInputSchema>;

const KnowledgePointSchema = z.object({
  title: z.string().describe('知识点的标题或问题。'),
  content: z.string().describe('对该知识点的详细解释或答案。'),
});

const ModuleSchema = z.object({
  title: z.string().describe('模块的标题，以一个相关的 Emoji 图标开头。'),
  knowledgePoints: z.array(KnowledgePointSchema).describe('一个包含该模块所有核心知识点的列表。'),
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
) {
  return generateCurriculumPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCurriculumPathPrompt',
  input: {schema: GenerateCurriculumPathInputSchema},
  output: {schema: GenerateCurriculumPathOutputSchema, stream: true},
  prompt: `你是一位顶级的课程设计师和特定主题的专家。你的任务是为给定的主题创建一个极其详细、引人入胜且循序渐进的学习路径。

为以下主题生成一个课程路径：{{{topic}}}

**核心要求:**

1.  **学习路径必须分为至少4个逻辑阶段** (例如：入门、基础、进阶、高级、实战项目)。每个阶段都有一个清晰的标题。
2.  **每个阶段内，创建多个（至少3个）非常细致的模块**。每个模块都有一个清晰、有趣的标题，并以一个相关的 Emoji 图标开头。
3.  **最重要的一点：每个模块的内容必须被组织成一个知识点（KnowledgePoint）列表。每个知识点都包含一个 "title" (问题或概念) 和一个 "content" (详细解释)。** 这就像一组问答卡片。
4.  **在知识点的 "content" 中，如果适用，请加入简短的代码示例来说明概念。所有代码示例都必须用 Markdown 代码块（例如 \`\`\`go ... \`\`\`）包裹起来，以便进行正确的格式化。**
5.  确保整个课程路径逻辑连贯，从零基础开始，逐步引导学习者成为该主题的专家。总模块数至少为12个。

**示例结构 (Go 语言):**

*   ### 阶段 1: 安装和设置
    *   **模块 1.1: 🚀 环境搭建**
        *   **知识点 1**: "如何在 Windows 上安装 Go?"
            *   内容: "访问官网下载 .msi 安装包，按提示操作，并将 C:\\Go\\bin 添加到 PATH 环境变量..."
        *   **知识点 2**: "GOPATH 和 GOROOT 是什么?"
            *   内容: "GOROOT 是 Go 的安装目录，GOPATH 是你的工作区..."
        *   **知识点 3**: "如何验证安装成功?"
            *   内容: "打开命令行，输入 \`go version\`，如果显示版本号则表示成功。例如: \`\`\`sh\ngo version go1.22.1 windows/amd64\n\`\`\`"
`,
});

const generateCurriculumPathFlow = ai.defineFlow(
  {
    name: 'generateCurriculumPathFlow',
    inputSchema: GenerateCurriculumPathInputSchema,
    outputSchema: GenerateCurriculumPathOutputSchema.optional(),
  },
  async (input) => {
    return stream(async (s) => {
      const {stream, response} = prompt(input);
      for await (const chunk of stream) {
        s.chunk(chunk.output);
      }
      return await response;
    });
  },
);
