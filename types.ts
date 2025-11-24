export type Section = 'intro' | 'freud_structure' | 'freud_dynamics' | 'jung' | 'comparison' | 'quiz';

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Archetype {
  name: string;
  description: string;
  icon: string;
  color: string;
  example: string; // Pop culture or real life example
}

export interface PsychStage {
  stage: string;
  description: string;
  conflict: string;
  adultExample: string; // Example of fixation in adulthood
}

export interface DefenseMechanism {
  name: string;
  description: string;
  example: string;
}