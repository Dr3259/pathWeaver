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
    content: `This module covers the fundamentals of ${moduleTitle}. You will learn about key concepts, historical context, and practical applications. The content includes reading materials, video lectures, and interactive examples to ensure a comprehensive understanding. At the end of the module, you will be assessed on your comprehension before proceeding to the next level.`,
    assessment: {
      type: 'problem-solving' as const,
      question: `Explain the core principles of ${moduleTitle} and provide one real-world example of its application.`,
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
            Your Path to Master <span className="text-primary">{decodedTopic}</span>
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Complete each module and pass the assessment to unlock the next one.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
              <p className="text-lg font-semibold">Weaving your learning path...</p>
              <p className="text-muted-foreground">Our AI is crafting the perfect curriculum for you.</p>
            </div>
          }
        >
          <PathGenerator topic={params.topic} />
        </Suspense>
      </main>
    </div>
  );
}
