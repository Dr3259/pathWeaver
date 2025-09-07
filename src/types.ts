export type ModuleStatus = 'locked' | 'unlocked' | 'completed';

export type KnowledgePoint = {
  title: string;
  content: string;
};

export type Module = {
  title: string;
  knowledgePoints: KnowledgePoint[];
};

export type Stage = {
    title: string;
    modules: Module[];
}

export type GenerateCurriculumPathOutput = {
  stages: Stage[];
};
