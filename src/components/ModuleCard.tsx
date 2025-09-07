import { Lock, BookOpen, CheckCircle, ChevronDown } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { AssessmentForm } from './AssessmentForm';
import type { Module, ModuleStatus } from '@/types';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';

type ModuleCardProps = {
  module: Module;
  status: ModuleStatus;
  moduleIndex: number;
  onAssessmentPassed: (moduleIndex: number) => void;
};

const statusConfig = {
  locked: {
    icon: Lock,
    label: '已锁定',
  },
  unlocked: {
    icon: BookOpen,
    label: '当前',
  },
  completed: {
    icon: CheckCircle,
    label: '已完成',
  },
} as const;

export function ModuleCard({ module, status, moduleIndex, onAssessmentPassed }: ModuleCardProps) {
  const config = statusConfig[status];
  const IconComponent = config.icon;
  const isDisabled = status === 'locked';

  const emoji = module.title.match(/^\p{Emoji}/u)?.[0];
  const titleText = emoji ? module.title.substring(emoji.length).trim() : module.title;

  return (
    <Accordion
      type="single"
      collapsible
      disabled={isDisabled}
      className={cn('rounded-lg border shadow-sm transition-all', isDisabled ? 'bg-secondary' : 'bg-card')}
    >
      <AccordionItem value={`item-${moduleIndex}`} className="border-b-0">
        <AccordionTrigger
          className={cn('p-4 font-headline text-lg hover:no-underline', {
            'cursor-not-allowed': isDisabled,
            'hover:bg-accent/5 dark:hover:bg-accent/10': !isDisabled,
          })}
        >
          <div className="flex items-center gap-4">
            <div
              className={cn('flex h-10 w-10 items-center justify-center rounded-full text-xl', {
                'bg-muted': status === 'locked',
                'bg-primary/10': status === 'unlocked',
                'bg-green-100 dark:bg-green-900/50': status === 'completed',
              })}
            >
              {emoji ? (
                <span>{emoji}</span>
              ) : (
                <IconComponent
                  className={cn('h-5 w-5', {
                    'text-muted-foreground': status === 'locked',
                    'text-primary': status === 'unlocked',
                    'text-green-600 dark:text-green-400': status === 'completed',
                  })}
                />
              )}
            </div>
            <div className="text-left">
              <h3 className={cn('font-semibold', isDisabled && 'text-muted-foreground')}>{titleText}</h3>
              <p className="text-sm text-muted-foreground">模块 {moduleIndex + 1}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge
              variant={status === 'completed' ? 'default' : status === 'unlocked' ? 'outline' : 'secondary'}
              className={cn({ 'border-accent text-accent': status === 'unlocked', 'bg-green-600 text-primary-foreground hover:bg-green-700': status === 'completed' })}
            >
              {config.label}
            </Badge>
            {!isDisabled && <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />}
          </div>
        </AccordionTrigger>
        <AccordionContent className="p-6 pt-0">
          <div className="prose prose-sm dark:prose-invert max-w-none mb-6 text-muted-foreground">
            <p>{module.content}</p>
          </div>
          {status === 'unlocked' && <AssessmentForm module={module} moduleIndex={moduleIndex} onAssessmentPassed={onAssessmentPassed} />}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
