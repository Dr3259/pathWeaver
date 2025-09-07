'use client';

import { useState, useEffect } from 'react';
import { readStreamableValue } from 'ai/rsc';
import { ModuleCard } from './ModuleCard';
import type { GenerateCurriculumPathOutput, ModuleStatus } from '@/types';
import { Button } from './ui/button';
import { Sparkles, PartyPopper, LoaderCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';

type LearningPathClientProps = {
  curriculumStream: any;
  topic: string;
};

export function LearningPathClient({ curriculumStream, topic }: LearningPathClientProps) {
  const [curriculum, setCurriculum] = useState<GenerateCurriculumPathOutput | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [pending, setPending] = useState(true);

  useEffect(() => {
    const processStream = async () => {
      try {
        let lastValue: GenerateCurriculumPathOutput | undefined = undefined;
        for await (const delta of readStreamableValue(curriculumStream)) {
          if(delta?.output) {
            lastValue = delta.output;
            setCurriculum(lastValue as GenerateCurriculumPathOutput | null);
          }
        }
      } catch (e: any) {
        setError(e);
      } finally {
        setPending(false);
      }
    };
    processStream();
  }, [curriculumStream]);

  if (pending && !curriculum) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <LoaderCircle className="mb-4 h-12 w-12 animate-spin text-primary" />
        <p className="text-lg font-semibold">正在为您编织学习路径...</p>
        <p className="text-muted-foreground">我们的人工智能正在为您打造完美的课程。</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-semibold text-destructive">哎呀！出错了。</p>
        <p className="text-muted-foreground">生成学习路径时遇到问题，请稍后重试。</p>
        <pre className="mt-4 text-xs text-left bg-muted p-4 rounded-md w-full max-w-2xl overflow-x-auto">
          {error.message}
        </pre>
      </div>
    );
  }

  const curriculumWithStages = curriculum?.stages || [];
  const totalModules = curriculumWithStages.reduce((acc, stage) => acc + stage.modules.length, 0);

  // Since we removed assessments, all modules are "completed" by default to allow free browsing.
  // If you re-introduce assessments, you'll need to manage this state properly.
  const [statuses] = useState<ModuleStatus[]>(() =>
    Array(totalModules).fill('unlocked')
  );

  const isCompleted = statuses.every((s) => s === 'completed') && totalModules > 0;

  if (isCompleted) {
    return (
      <Card className="animate-in fade-in-50 zoom-in-95 p-8 text-center md:p-16">
        <CardContent className="flex flex-col items-center">
          <PartyPopper className="mb-6 h-24 w-24 text-accent" />
          <h2 className="font-headline text-3xl font-bold text-primary">恭喜！</h2>
          <p className="mt-2 max-w-md text-lg text-muted-foreground">
            您已成功完成{' '}
            <span className="font-semibold text-foreground">{topic}</span> 的学习路径。
          </p>
          <Button className="mt-8" onClick={() => (window.location.href = '/')}>
            <Sparkles className="mr-2 h-4 w-4" />
            编织一条新路径
          </Button>
        </CardContent>
      </Card>
    );
  }

  let moduleCounter = 0;

  return (
    <div className="space-y-8">
      {curriculumWithStages.map((stage, stageIndex) => (
        <div key={stageIndex} className="space-y-4">
          <h2 className="font-headline text-2xl font-bold tracking-tight border-b pb-2">{stage.title}</h2>
          {stage.modules.map((module) => {
            const moduleIndex = moduleCounter;
            moduleCounter++;
            return (
              <ModuleCard
                key={moduleIndex}
                module={module}
                status={statuses[moduleIndex]}
              />
            );
          })}
        </div>
      ))}
      {pending && (
         <div className="flex items-center justify-center py-10 text-center">
           <LoaderCircle className="mr-2 h-5 w-5 animate-spin text-primary" />
           <p className="text-muted-foreground">AI 仍在努力构建余下的部分...</p>
         </div>
       )}
    </div>
  );
}
