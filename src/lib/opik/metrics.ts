// StakeCommit Custom Opik Metrics
// These are LLM-as-judge metrics for evaluation dimensions

export interface MetricScore {
  name: string;
  value: number; // 0-1 normalized
  reason: string;
}

// Metric definitions for Opik dashboard
export const METRIC_DEFINITIONS = {
  authenticity: {
    name: "authenticity_score",
    description:
      "Detects AI-generated vs genuine learning. Checks for personal voice, specific examples, and authentic struggle.",
    type: "llm_as_judge",
  },
  depth: {
    name: "depth_score",
    description:
      "Measures conceptual understanding vs surface-level knowledge. Checks for 'why' explanations and concept connections.",
    type: "llm_as_judge",
  },
  application: {
    name: "application_score",
    description:
      "Evaluates practical application. Requires working projects, experiments, or real problem-solving.",
    type: "llm_as_judge",
  },
  progress: {
    name: "progress_score",
    description:
      "Tracks week-over-week advancement. Looks for new skills, harder challenges, and growth trajectory.",
    type: "llm_as_judge",
  },
} as const;

// Convert 0-100 score to 0-1 for Opik
export function normalizeScore(score: number): number {
  return Math.max(0, Math.min(1, score / 100));
}

// Create feedback scores array for Opik trace
export function createFeedbackScores(scores: {
  authenticity: number;
  depth: number;
  application: number;
  progress: number;
}): Array<{ name: string; value: number }> {
  return [
    { name: "authenticity", value: normalizeScore(scores.authenticity) },
    { name: "depth", value: normalizeScore(scores.depth) },
    { name: "application", value: normalizeScore(scores.application) },
    { name: "progress", value: normalizeScore(scores.progress) },
  ];
}
