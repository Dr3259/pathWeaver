'use client';

import { useState } from 'react';
import { ModuleCard } from './ModuleCard';
import type { GenerateCurriculumPathOutput, ModuleStatus } from '@/types';
import { Button } from './ui/button';
import { Sparkles, PartyPopper } from 'lucide-react';
import { Card, CardContent } from './ui/card';

type LearningPathClientProps = {
  curriculum: GenerateCurriculumPathOutput | null;
  topic: string;
  error: Error | null;
};

export function LearningPathClient({ curriculum, topic, error }: LearningPathClientProps) {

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

  if (!curriculum) {
    // This case should ideally be handled by Suspense, but as a fallback:
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-semibold">正在加载...</p>
      </div>
    );
  }


  const curriculumWithStages = curriculum.stages || [];
  const totalModules = curriculumWithStages.reduce((acc, stage) => acc + stage.modules.length, 0);

  // All modules are "unlocked" by default to allow free browsing.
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
    <div className="space-y-8 animate-in fade-in-50">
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
    </div>
  );
}