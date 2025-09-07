'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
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
      Submit for Review
    </Button>
  );
}

export function AssessmentForm({ module, moduleIndex, onAssessmentPassed }: AssessmentFormProps) {
  const [state, formAction] = useFormState(handleAssessment, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success === true) {
      if (state.isReady) {
        toast({
          title: 'Assessment Passed!',
          description: state.reasoning,
        });
        onAssessmentPassed(moduleIndex);
        formRef.current?.reset();
      } else {
        toast({
          title: 'Almost there!',
          description: state.reasoning || 'Please review the module content and try again.',
          variant: 'destructive',
        });
      }
    } else if (state.success === false && state.message) {
      toast({
        title: 'Error',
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
          Checkpoint Assessment
        </CardTitle>
        <CardDescription>{module.assessment.question}</CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-4">
          <input type="hidden" name="moduleContent" value={module.content} />
          <Textarea name="userResponse" placeholder="Your answer..." rows={5} required className="bg-card" />
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
