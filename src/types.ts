export type ModuleStatus = 'locked' | 'unlocked' | 'completed';

export type Module = {
  title: string;
  content: string;
  assessment: {
    type: 'quiz' | 'exercise' | 'problem-solving';
    question: string;
  };
};

export type Curriculum = Module[];
