// StakeCommit Evaluation Types

export interface DimensionScore {
  score: number; // 0-100
  reasoning: string;
}

export interface EvaluationResult {
  authenticity: DimensionScore;
  depth: DimensionScore;
  application: DimensionScore;
  progress: DimensionScore;
  overall: number;
  passed: boolean;
  evaluatedAt: string;
  weekNumber: number;
}

export interface EvaluationInput {
  proofText: string;
  weekNumber: number;
  learningGoal?: string;
  previousWeeksSummary?: string;
}
