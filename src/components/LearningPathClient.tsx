'use client';

import { useState } from 'react';
import { ModuleCard } from './ModuleCard';
import type { CurriculumWithStages, ModuleStatus } from '@/types';
import { Button } from './ui/button';
import { Sparkles, PartyPopper } from 'lucide-react';
import { Card, CardContent } from './ui/card';

type LearningPathClientProps = {
  initialCurriculumWithStages: CurriculumWithStages;
  topic: string;
};

export function LearningPathClient({ initialCurriculumWithStages, topic }: LearningPathClientProps) {
    const totalModules = initialCurriculumWithStages.reduce((acc, stage) => acc + stage.modules.length, 0);
  const [statuses, setStatuses] = useState<ModuleStatus[]>(() =>
    Array(totalModules).fill(null).map((_, index) => (index === 0 ? 'unlocked' : 'locked'))
  );

  const handleAssessmentPassed = (moduleIndex: number) => {
    setStatuses((prevStatuses) => {
      const newStatuses = [...prevStatuses];
      newStatuses[moduleIndex] = 'completed';
      if (moduleIndex + 1 < newStatuses.length) {
        newStatuses[moduleIndex + 1] = 'unlocked';
      }
      return newStatuses;
    });
  };

  const isCompleted = statuses.every((s) => s === 'completed');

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
      {initialCurriculumWithStages.map((stage, stageIndex) => (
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
                moduleIndex={moduleIndex}
                onAssessmentPassed={handleAssessmentPassed}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
