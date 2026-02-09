// lib/opik/custom-metrics.ts
// Custom Opik metrics for StakeCommit evaluation

import { BaseMetric, EvaluationScoreResult } from "opik";
import { z } from "opik";

// Validation schema for our metrics
const evaluationSchema = z.object({
  output: z.object({
    passed: z.boolean(),
    overall: z.number(),
    authenticity: z.object({
      score: z.number(),
      reasoning: z.string(),
    }),
    depth: z.object({
      score: z.number(),
      reasoning: z.string(),
    }),
    application: z.object({
      score: z.number(),
      reasoning: z.string(),
    }),
    progress: z.object({
      score: z.number(),
      reasoning: z.string(),
    }),
  }),
  expected_label: z.enum(["authentic", "gaming", "edge"]),
});

type EvaluationInput = z.infer<typeof evaluationSchema>;

/**
 * Accuracy metric - checks if prediction matches expected label
 */
export class AccuracyMetric extends BaseMetric {
  validationSchema = evaluationSchema;

  constructor() {
    super("accuracy", true);
  }

  async score(input: EvaluationInput): Promise<EvaluationScoreResult> {
    const predicted = input.output.passed ? "authentic" : "gaming";
    const actual = input.expected_label;

    // Gaming predictions should also catch edge cases
    const correct =
      predicted === actual ||
      (predicted === "gaming" && actual === "edge");

    return {
      name: this.name,
      value: correct ? 1.0 : 0.0,
      reason: `Predicted: ${predicted}, Actual: ${actual}`,
    };
  }
}

/**
 * Authenticity score metric - normalized 0-1
 */
export class AuthenticityScoreMetric extends BaseMetric {
  validationSchema = evaluationSchema;

  constructor() {
    super("authenticity_score", true);
  }

  async score(input: EvaluationInput): Promise<EvaluationScoreResult> {
    const score = input.output.authenticity?.score ?? 0;
    return {
      name: this.name,
      value: score / 100, // Normalize to 0-1
      reason: input.output.authenticity?.reasoning,
    };
  }
}

/**
 * Depth score metric - normalized 0-1
 */
export class DepthScoreMetric extends BaseMetric {
  validationSchema = evaluationSchema;

  constructor() {
    super("depth_score", true);
  }

  async score(input: EvaluationInput): Promise<EvaluationScoreResult> {
    const score = input.output.depth?.score ?? 0;
    return {
      name: this.name,
      value: score / 100,
      reason: input.output.depth?.reasoning,
    };
  }
}

/**
 * Application score metric - normalized 0-1
 */
export class ApplicationScoreMetric extends BaseMetric {
  validationSchema = evaluationSchema;

  constructor() {
    super("application_score", true);
  }

  async score(input: EvaluationInput): Promise<EvaluationScoreResult> {
    const score = input.output.application?.score ?? 0;
    return {
      name: this.name,
      value: score / 100,
      reason: input.output.application?.reasoning,
    };
  }
}

/**
 * Progress score metric - normalized 0-1
 */
export class ProgressScoreMetric extends BaseMetric {
  validationSchema = evaluationSchema;

  constructor() {
    super("progress_score", true);
  }

  async score(input: EvaluationInput): Promise<EvaluationScoreResult> {
    const score = input.output.progress?.score ?? 0;
    return {
      name: this.name,
      value: score / 100,
      reason: input.output.progress?.reasoning,
    };
  }
}

/**
 * Overall score metric - normalized 0-1
 */
export class OverallScoreMetric extends BaseMetric {
  validationSchema = evaluationSchema;

  constructor() {
    super("overall_score", true);
  }

  async score(input: EvaluationInput): Promise<EvaluationScoreResult> {
    const score = input.output.overall ?? 0;
    return {
      name: this.name,
      value: score / 100,
      reason: `Overall evaluation score: ${score}/100`,
    };
  }
}

/**
 * Get all scoring metrics for experiments
 */
export function getAllMetrics() {
  return [
    new AccuracyMetric(),
    new AuthenticityScoreMetric(),
    new DepthScoreMetric(),
    new ApplicationScoreMetric(),
    new ProgressScoreMetric(),
    new OverallScoreMetric(),
  ];
}
