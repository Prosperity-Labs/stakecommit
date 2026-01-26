import Anthropic from "@anthropic-ai/sdk";
import { EvaluationResult, EvaluationInput } from "./types";
import { EVALUATION_PROMPT, buildEvaluationMessage } from "./prompts";

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function evaluateLearningProof(
  input: EvaluationInput
): Promise<EvaluationResult> {
  const { proofText, weekNumber, learningGoal, previousWeeksSummary } = input;

  try {
    const response = await anthropic.messages.create({
      model: "claude-opus-4-5-20251101",
      max_tokens: 2000,
      system: EVALUATION_PROMPT,
      messages: [
        {
          role: "user",
          content: buildEvaluationMessage(
            proofText,
            weekNumber,
            learningGoal,
            previousWeeksSummary
          ),
        },
      ],
    });

    // Extract text content from response
    const textContent = response.content.find((block) => block.type === "text");
    if (!textContent || textContent.type !== "text") {
      throw new Error("No text content in response");
    }

    // Parse JSON response (strip markdown code blocks if present)
    let jsonText = textContent.text.trim();

    // Remove markdown code blocks if Claude wrapped the response
    if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const rawResult = JSON.parse(jsonText);

    // Build full result with metadata
    const result: EvaluationResult = {
      authenticity: rawResult.authenticity,
      depth: rawResult.depth,
      application: rawResult.application,
      progress: rawResult.progress,
      overall: rawResult.overall,
      passed: rawResult.passed,
      evaluatedAt: new Date().toISOString(),
      weekNumber,
    };

    return result;
  } catch (error) {
    console.error("Evaluation error:", error);
    throw new Error(
      `Failed to evaluate learning proof: ${error instanceof Error ? error.message : "Unknown error"}`
    );
  }
}

// Helper to validate a result meets passing criteria
export function validatePassing(result: EvaluationResult): {
  passed: boolean;
  reasons: string[];
} {
  const reasons: string[] = [];

  if (result.overall < 70) {
    reasons.push(`Overall score ${result.overall} is below 70`);
  }

  if (result.authenticity.score < 60) {
    reasons.push(
      `Authenticity score ${result.authenticity.score} is below 60`
    );
  }

  const dimensions = ["depth", "application", "progress"] as const;
  for (const dim of dimensions) {
    if (result[dim].score < 50) {
      reasons.push(`${dim} score ${result[dim].score} is below 50`);
    }
  }

  return {
    passed: reasons.length === 0,
    reasons,
  };
}
