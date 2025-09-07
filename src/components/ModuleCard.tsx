import { Lock, BookOpen, CheckCircle } from 'lucide-react';
import type { Module, ModuleStatus } from '@/types';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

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
    label: '已解锁',
  },
  completed: {
    icon: CheckCircle,
    label: '已完成',
  },
} as const;

export function ModuleCard({ module, status }: ModuleCardProps) {
  const config = statusConfig[status];
  const IconComponent = config.icon;
  const isDisabled = status === 'locked';

  const emoji = module.title.match(/^\p{Emoji}/u)?.[0];
  const titleText = emoji ? module.title.substring(emoji.length).trim() : module.title;

  return (
    <Card
      className={cn('transition-all', isDisabled ? 'bg-secondary/50' : 'bg-card', {
        'border-primary shadow-lg': status === 'unlocked',
        'border-green-600': status === 'completed',
      })}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4">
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
            <CardTitle className={cn('font-headline text-lg', isDisabled && 'text-muted-foreground')}>{titleText}</CardTitle>
          </div>
        </div>
        <Badge
          variant={status === 'completed' ? 'default' : status === 'unlocked' ? 'outline' : 'secondary'}
          className={cn({
            'border-primary text-primary': status === 'unlocked',
            'bg-green-600 text-primary-foreground hover:bg-green-700': status === 'completed',
          })}
        >
          {config.label}
        </Badge>
      </CardHeader>
      {!isDisabled && (
        <CardContent className="p-6 pt-0">
          <Accordion type="multiple" className="w-full">
            {module.knowledgePoints.map((point, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>{point.title}</AccordionTrigger>
                <AccordionContent>
                  <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/80"
                       dangerouslySetInnerHTML={{ __html: point.content }} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      )}
    </Card>
  );
}