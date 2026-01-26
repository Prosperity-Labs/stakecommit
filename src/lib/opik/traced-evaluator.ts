import { evaluateLearningProof } from "../ai/evaluator";
import { EvaluationInput, EvaluationResult } from "../ai/types";
import { createEvaluationTrace } from "./client";
import { createFeedbackScores } from "./metrics";

/**
 * Traced version of the learning proof evaluator.
 * Wraps the evaluation with Opik tracing for observability.
 */
export async function evaluateWithTracing(
  input: EvaluationInput
): Promise<{ result: EvaluationResult; traceId: string }> {
  // Create Opik trace
  const trace = createEvaluationTrace({
    proofText: input.proofText,
    weekNumber: input.weekNumber,
    learningGoal: input.learningGoal,
  });

  try {
    // Run the actual evaluation
    const result = await evaluateLearningProof(input);

    // Update trace with output and feedback scores
    trace.update({
      output: result,
      feedback_scores: createFeedbackScores({
        authenticity: result.authenticity.score,
        depth: result.depth.score,
        application: result.application.score,
        progress: result.progress.score,
      }),
    });

    // End trace successfully (send to Opik Cloud)
    await trace.end({ status: "success" });

    return {
      result,
      traceId: trace.id,
    };
  } catch (error) {
    // End trace with error
    await trace.end({
      status: "error",
      error: error instanceof Error ? error.message : "Unknown error",
    });
    throw error;
  }
}

/**
 * Get the Opik dashboard URL for a trace
 */
export function getTraceUrl(traceId: string): string {
  const workspace = process.env.OPIK_WORKSPACE || "default";
  return `https://www.comet.com/opik/${workspace}/traces/${traceId}`;
}
