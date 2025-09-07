'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { handleAssessment } from '@/app/actions';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Module } from '@/types';
import { LoaderCircle, Sparkles } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

type AssessmentFormProps = {
  module: Module;
  moduleIndex: number;
  onAssessmentPassed: (moduleIndex: number) => void;
};

const initialState = {
  success: undefined,
  isReady: false,
  reasoning: '',
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? (
        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Sparkles className="mr-2 h-4 w-4" />
      )}
      提交以供审核
    </Button>
  );
}

export function AssessmentForm({ module, moduleIndex, onAssessmentPassed }: AssessmentFormProps) {
  const [state, formAction] = useActionState(handleAssessment, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success === true) {
      if (state.isReady) {
        toast({
          title: '评估通过！',
          description: state.reasoning,
        });
        onAssessmentPassed(moduleIndex);
        formRef.current?.reset();
      } else {
        toast({
          title: '就差一点了！',
          description: state.reasoning || '请复习模块内容后重试。',
          variant: 'destructive',
        });
      }
    } else if (state.success === false && state.message) {
      toast({
        title: '错误',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, moduleIndex, onAssessmentPassed]);

  return (
    <Card className="border-accent border-dashed bg-secondary/50">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          检查点评估
        </CardTitle>
        <CardDescription>{module.assessment.question}</CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-4">
          <input type="hidden" name="moduleContent" value={module.content} />
          <Textarea name="userResponse" placeholder="你的答案..." rows={5} required className="bg-card" />
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
