export const categoryOrder = [
  "Pattern recognition",
  "Matrix reasoning",
  "Number sequences",
  "Verbal analogies",
  "Logical deduction",
  "Spatial reasoning",
  "Working memory",
  "Timed problem solving"
] as const;

export type QuestionCategory = (typeof categoryOrder)[number];

export type Difficulty = "easy" | "medium" | "hard" | "very hard";

export const difficultyPoints: Record<Difficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
  "very hard": 4
};

export type FillName =
  | "ink"
  | "slate"
  | "teal"
  | "gold"
  | "coral"
  | "plum"
  | "white"
  | "red"
  | "blue"
  | "green"
  | "yellow"
  | "black";

export type ShapeName =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "hexagon"
  | "plus"
  | "star"
  | "lShape"
  | "arrow"
  | "turnHalf"
  | "mirrorHorizontal";

export type DotPosition = "upper-left" | "upper-right" | "lower-left" | "lower-right" | "center";

export type VisualCell = {
  shape?: ShapeName;
  fill?: FillName;
  accent?: FillName;
  rotation?: number;
  count?: number;
  dot?: DotPosition;
  parts?: VisualCell[];
  miniGrid?: string[];
  miniGridColumns?: number;
  text?: string;
  missing?: boolean;
};

export type VisualSpec =
  | {
      kind: "sequence";
      label?: string;
      cells: VisualCell[];
    }
  | {
      kind: "matrix";
      label?: string;
      columns: number;
      cells: VisualCell[];
    }
  | {
      kind: "spatial";
      label?: string;
      columns?: number;
      cells: VisualCell[];
    }
  | {
      kind: "memory";
      label?: string;
      rows: string[];
    };

export type AnswerOption = {
  id: string;
  label: string;
  visual?: VisualCell;
};

export type Question = {
  id: string;
  category: QuestionCategory;
  difficulty: Difficulty;
  points: number;
  text: string;
  visual?: VisualSpec;
  options: AnswerOption[];
  correctOptionId: string;
  explanation: string;
};

export type TestDefinition = {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  emphasis: string[];
  durationSeconds: number;
  questions: Question[];
};

export type Answers = Record<string, string | undefined>;

export type CategoryBreakdown = {
  category: QuestionCategory;
  score: number;
  maxScore: number;
  correct: number;
  attempted: number;
  total: number;
  percentage: number;
};

export type AssessmentResult = {
  testId: string;
  testTitle: string;
  rawScore: number;
  maxScore: number;
  percentage: number;
  estimatedRange: string;
  bandLabel: string;
  overallPerformance: string;
  bestCategory: QuestionCategory;
  weakestCategory: QuestionCategory;
  reasoningStyle: string;
  improvementTips: string[];
  categoryBreakdown: CategoryBreakdown[];
  answers: Answers;
  completedAt: string;
  timeUsedSeconds: number;
};

export const decisionSkillOrder = [
  "Evidence use",
  "Risk calibration",
  "Ethical judgment",
  "Prioritization",
  "Adaptability",
  "Long-term thinking"
] as const;

export type DecisionSkill = (typeof decisionSkillOrder)[number];

export type DecisionScores = Record<DecisionSkill, number>;

export type DecisionOption = {
  id: string;
  label: string;
  detail: string;
  scores: DecisionScores;
  feedback: string;
};

export type DecisionScenario = {
  id: string;
  domain: string;
  title: string;
  scenario: string;
  prompt: string;
  options: DecisionOption[];
};

export type DecisionAnswers = Record<string, string | undefined>;

export type DecisionSkillBreakdown = {
  skill: DecisionSkill;
  score: number;
  maxScore: number;
  percentage: number;
  interpretation: string;
};

export type DecisionResult = {
  totalScore: number;
  maxScore: number;
  percentage: number;
  bandLabel: string;
  profileSummary: string;
  topSkills: DecisionSkill[];
  growthSkills: DecisionSkill[];
  skillBreakdown: DecisionSkillBreakdown[];
  strengths: string[];
  improvementPlan: string[];
  answers: DecisionAnswers;
  completedAt: string;
};

export type WorkingMemoryMode = "forward" | "backward";

export type WorkingMemoryTrial = {
  mode: WorkingMemoryMode;
  length: number;
  sequence: string;
  expected: string;
  response: string;
  correct: boolean;
  responseTimeMs: number;
};

export type WorkingMemoryResult = {
  maxForwardSpan: number;
  maxBackwardSpan: number;
  totalTrials: number;
  correctTrials: number;
  accuracyPercentage: number;
  averageResponseTimeMs: number;
  completedAt: string;
  trials: WorkingMemoryTrial[];
};
