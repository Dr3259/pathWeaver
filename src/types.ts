export type ModuleStatus = 'locked' | 'unlocked' | 'completed';

export type KnowledgePoint = {
  title: string;
  content: string;
};

export type Module = {
  title: string;
  knowledgePoints: KnowledgePoint[];
  assessment: {
    type: 'quiz' | 'exercise' | 'problem-solving';
    question: string;
  };
};

export type Curriculum = Module[];

export type Stage = {
    title: string;
    modules: Module[];
}

export type CurriculumWithStages = Stage[];
```