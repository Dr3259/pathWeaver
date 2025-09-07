import { generateCurriculumPath } from '@/ai/flows/generate-curriculum-path';
import { LearningPathClient } from '@/components/LearningPathClient';
import { Header } from '@/components/Header';
import { Suspense } from 'react';
import { LoaderCircle } from 'lucide-react';

type PathPageProps = {
  params: {
    topic: string;
  };
};

async function PathGenerator({ topic }: { topic: string }) {
  const decodedTopic = decodeURIComponent(topic);
  const { modules } = await generateCurriculumPath({ topic: decodedTopic });

  const curriculum = modules.map((moduleTitle) => ({
    title: moduleTitle,
    content: `本模块涵盖了 ${moduleTitle} 的基础知识。您将学习到关键概念、历史背景和实际应用。内容包括阅读材料、视频讲座和互动示例，以确保全面理解。在模块结束时，您将接受理解能力评估，然后才能进入下一个级别。`,
    assessment: {
      type: 'problem-solving' as const,
      question: `解释 ${moduleTitle} 的核心原则，并提供一个其在现实世界中的应用实例。`,
    },
  }));

  return <LearningPathClient initialCurriculum={curriculum} topic={decodedTopic} />;
}

export default function PathPage({ params }: PathPageProps) {
  const decodedTopic = decodeURIComponent(params.topic);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 container py-8 md:py-12">
        <div className="mb-8">
          <h1 className="font-headline text-4xl font-bold tracking-tight">
            您通往 <span className="text-primary">{decodedTopic}</span> 的精通之路
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            完成每个模块并通过评估以解锁下一个模块。
          </p>
        </div>
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
              <p className="text-lg font-semibold">正在为您编织学习路径...</p>
              <p className="text-muted-foreground">我们的人工智能正在为您打造完美的课程。</p>
            </div>
          }
        >
          <PathGenerator topic={params.topic} />
        </Suspense>
      </main>
    </div>
  );
}
