import { generateCurriculumPath } from '@/ai/flows/generate-curriculum-path';
import { LearningPathClient } from '@/components/LearningPathClient';
import { Header } from '@/components/Header';
import { Suspense } from 'react';
import { LoaderCircle } from 'lucide-react';
import { readStreamableValue } from 'ai/rsc';

type PathPageProps = {
  params: {
    topic: string;
  };
};

async function PathGenerator({ topic }: { topic: string }) {
  const decodedTopic = decodeURIComponent(topic);
  const stream = await generateCurriculumPath({ topic: decodedTopic });
  
  // The stream is now passed directly to the client component.
  // The client will use readStreamableValue to process it.
  return <LearningPathClient curriculumStream={stream} topic={decodedTopic} />;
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
            点击下方的知识点来学习。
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
