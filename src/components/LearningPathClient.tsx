'use client';

import { useState } from 'react';
import { ModuleCard } from './ModuleCard';
import type { Curriculum, ModuleStatus } from '@/types';
import { Button } from './ui/button';
import { Sparkles, PartyPopper } from 'lucide-react';
import { Card, CardContent } from './ui/card';

type LearningPathClientProps = {
  initialCurriculum: Curriculum;
  topic: string;
};

export function LearningPathClient({ initialCurriculum, topic }: LearningPathClientProps) {
  const [statuses, setStatuses] = useState<ModuleStatus[]>(() =>
    initialCurriculum.map((_, index) => (index === 0 ? 'unlocked' : 'locked'))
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
          <h2 className="font-headline text-3xl font-bold text-primary">Congratulations!</h2>
          <p className="mt-2 max-w-md text-lg text-muted-foreground">
            You have successfully completed the learning path for{' '}
            <span className="font-semibold text-foreground">{topic}</span>.
          </p>
          <Button className="mt-8" onClick={() => (window.location.href = '/')}>
            <Sparkles className="mr-2 h-4 w-4" />
            Weave a New Path
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {initialCurriculum.map((module, index) => (
        <ModuleCard
          key={index}
          module={module}
          status={statuses[index]}
          moduleIndex={index}
          onAssessmentPassed={handleAssessmentPassed}
        />
      ))}
    </div>
  );
}
