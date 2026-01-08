
export interface Question {
  id?: string;
  topic: string;
  latex: string;
  correct: string;
  distractors: string[];
  expl: string;
  difficulty: number; // IRT Parameter b (-3.0 to 3.0)
  bloom: 'Remembering' | 'Understanding' | 'Applying' | 'Analyzing' | 'Evaluating' | 'Creating';
}

export interface Career {
  title: string;
  description: string;
  income: string;
  roadmap: string;
  emoji: string;
  color: string;
}

export interface CommunityPost {
  id: string;
  votes: number;
  tag: string;
  title: string;
  content: string;
}

export interface VideoRecommendation {
  id: string;
  t: string;
  topic?: string;
}

export type TestState = 'start' | 'loading_q' | 'question' | 'feedback' | 'result';
