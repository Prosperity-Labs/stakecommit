// lib/opik/setup.ts
// Complete Opik Setup for StakeCommit Optimization Showcase

import Anthropic from "@anthropic-ai/sdk";
import { EvaluationResult } from "../ai/types";
import { EVALUATION_PROMPT, buildEvaluationMessage } from "../ai/prompts";
import { TestExample } from "../data/test-dataset";
import { trace, OPIK_PROJECT } from "./client";
import { createFeedbackScores } from "./metrics";

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// ============================================
// 1. CUSTOM METRICS DEFINITIONS
// ============================================

export const CUSTOM_METRICS = {
  authenticity: {
    name: "authenticity_score",
    description: "Detects AI-generated vs genuine personal learning (0-100)",
  },
  depth: {
    name: "depth_score",
    description: "Surface understanding vs conceptual mastery (0-100)",
  },
  application: {
    name: "application_score",
    description: "Theory-only vs building real projects (0-100)",
  },
  progress: {
    name: "progress_score",
    description: "Week-over-week skill advancement (0-100)",
  },
} as const;

// ============================================
// 2. EVALUATION WITH METRICS LOGGING
// ============================================

interface EvaluationOptions {
  experimentName?: string;
  testId?: string;
  promptVariation?: string;
}

export async function evaluateLearningProofWithMetrics(
  proofText: string,
  weekNumber: number,
  options?: EvaluationOptions
): Promise<{ result: EvaluationResult; traceId: string }> {
  // Create Opik trace with experiment context
  const traceObj = trace({
    name: options?.experimentName || "learning_evaluation",
    input: {
      proofText: proofText.substring(0, 500) + (proofText.length > 500 ? "..." : ""),
      weekNumber,
      testId: options?.testId,
    },
    metadata: {
      timestamp: new Date().toISOString(),
      model: "claude-opus-4-5-20251101",
      experiment: options?.experimentName,
      testId: options?.testId,
      hasPromptVariation: !!options?.promptVariation,
    },
  });

  try {
    // Use custom prompt variation if provided, otherwise use base prompt
    const systemPrompt = options?.promptVariation || EVALUATION_PROMPT;

    const response = await anthropic.messages.create({
      model: "claude-opus-4-5-20251101",
      max_tokens: 2000,
      system: systemPrompt,
      messages: [
        {
          role: "user",
          content: buildEvaluationMessage(proofText, weekNumber),
        },
      ],
    });

    // Extract text content
    const textContent = response.content.find((block) => block.type === "text");
    if (!textContent || textContent.type !== "text") {
      throw new Error("No text content in response");
    }

    // Parse JSON response
    let jsonText = textContent.text.trim();
    if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "");
    }

    const rawResult = JSON.parse(jsonText);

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

    // Update trace with output and all 4 custom metric scores
    traceObj.update({
      output: result,
      feedback_scores: createFeedbackScores({
        authenticity: result.authenticity.score,
        depth: result.depth.score,
        application: result.application.score,
        progress: result.progress.score,
      }),
    });

    // End trace successfully
    await traceObj.end({ status: "success" });

    return {
      result,
      traceId: traceObj.id,
    };
  } catch (error) {
    await traceObj.end({
      status: "error",
      error: error instanceof Error ? error.message : "Unknown error",
    });
    throw error;
  }
}

// ============================================
// 3. BATCH DATASET EVALUATION
// ============================================

export interface DatasetResult {
  id: string;
  predicted: "authentic" | "gaming";
  actual: string;
  correct: boolean;
  scores: EvaluationResult;
  traceId: string;
}

export interface DatasetEvaluationResults {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  totalExamples: number;
  correctPredictions: number;
  results: DatasetResult[];
  experimentName: string;
  timestamp: string;
}

export async function evaluateTestDataset(
  dataset: TestExample[],
  experimentName: string = "test_evaluation",
  promptVariation?: string,
  onProgress?: (current: number, total: number, id: string) => void
): Promise<DatasetEvaluationResults> {
  console.log(`\nEvaluating ${dataset.length} examples for experiment: ${experimentName}`);

  const results: DatasetResult[] = [];

  for (let i = 0; i < dataset.length; i++) {
    const example = dataset[i];
    console.log(`[${i + 1}/${dataset.length}] Evaluating ${example.id}...`);

    if (onProgress) {
      onProgress(i + 1, dataset.length, example.id);
    }

    try {
      const { result, traceId } = await evaluateLearningProofWithMetrics(
        example.text,
        1, // Week 1 for test purposes
        {
          experimentName,
          testId: example.id,
          promptVariation,
        }
      );

      // Determine predicted label based on pass/fail
      const predicted: "authentic" | "gaming" = result.passed ? "authentic" : "gaming";

      // Check if prediction is correct
      const correct =
        (predicted === "authentic" && example.label === "authentic") ||
        (predicted === "gaming" && (example.label === "gaming" || example.label === "edge"));

      results.push({
        id: example.id,
        predicted,
        actual: example.label,
        correct,
        scores: result,
        traceId,
      });

      console.log(
        `   ${example.id}: predicted=${predicted}, actual=${example.label}, correct=${correct}`
      );

      // Small delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`   Error evaluating ${example.id}:`, error);
      // Continue with next example
    }
  }

  // Calculate metrics
  const totalCorrect = results.filter((r) => r.correct).length;
  const accuracy = results.length > 0 ? totalCorrect / results.length : 0;

  // Calculate precision and recall for "authentic" class
  const truePositives = results.filter(
    (r) => r.predicted === "authentic" && r.actual === "authentic"
  ).length;
  const falsePositives = results.filter(
    (r) => r.predicted === "authentic" && r.actual !== "authentic"
  ).length;
  const falseNegatives = results.filter(
    (r) => r.predicted === "gaming" && r.actual === "authentic"
  ).length;

  const precision = truePositives + falsePositives > 0
    ? truePositives / (truePositives + falsePositives)
    : 0;
  const recall = truePositives + falseNegatives > 0
    ? truePositives / (truePositives + falseNegatives)
    : 0;
  const f1Score = precision + recall > 0
    ? (2 * precision * recall) / (precision + recall)
    : 0;

  console.log(`\n========== ${experimentName} Results ==========`);
  console.log(`Accuracy: ${(accuracy * 100).toFixed(1)}%`);
  console.log(`Precision: ${(precision * 100).toFixed(1)}%`);
  console.log(`Recall: ${(recall * 100).toFixed(1)}%`);
  console.log(`F1 Score: ${(f1Score * 100).toFixed(1)}%`);
  console.log(`Correct: ${totalCorrect}/${results.length}`);
  console.log(`==========================================\n`);

  return {
    accuracy,
    precision,
    recall,
    f1Score,
    totalExamples: results.length,
    correctPredictions: totalCorrect,
    results,
    experimentName,
    timestamp: new Date().toISOString(),
  };
}

// ============================================
// 4. PROMPT VARIATIONS FOR OPTIMIZATION
// ============================================

export function generatePromptVariations(basePrompt: string): string[] {
  return [
    // Variation 1: Emphasize personal voice
    basePrompt + `

ADDITIONAL EMPHASIS:
Pay special attention to personal voice and unique struggles. Genuine learners share their confusion, mistakes, and "aha" moments. Gaming attempts are often too polished or generic.`,

    // Variation 2: Focus on specifics
    basePrompt + `

ADDITIONAL EMPHASIS:
Require specific examples, not generic statements. Real learning includes concrete details: specific tools, exact errors encountered, particular concepts that were confusing. Vague submissions should score lower on authenticity.`,

    // Variation 3: Detect AI patterns
    basePrompt + `

ADDITIONAL EMPHASIS:
Watch carefully for AI-typical language patterns: "In conclusion", "Furthermore", "It's important to note", overly formal academic tone, perfect grammar without personality. These are strong indicators of gaming.`,

    // Variation 4: Evidence of struggle
    basePrompt + `

ADDITIONAL EMPHASIS:
Genuine learning includes confusion, mistakes, and iteration. Look for evidence of struggle: "I thought X but realized Y", "my first attempt failed because...", "I'm still confused about...". Perfect understanding without struggle is suspicious.`,

    // Variation 5: Application emphasis
    basePrompt + `

ADDITIONAL EMPHASIS:
Highly weight actual building, coding, or experimenting over just reading. The application score should be near zero if they only describe reading/watching without hands-on work. Look for: code snippets, project descriptions, experiment results.`,

    // Variation 6: Metacognition
    basePrompt + `

ADDITIONAL EMPHASIS:
Look for reflection on the learning process itself (metacognition). Authentic learners often comment on HOW they learn, not just WHAT they learned. Examples: "I learn better by...", "I realized my study method was wrong...", "breaking this into chunks helped me..."`,

    // Variation 7: Stricter threshold
    basePrompt + `

ADDITIONAL EMPHASIS:
Be stricter in your evaluation. When in doubt, err on the side of lower scores. Anything that seems questionable should fail authenticity. It's better to have false negatives (failing authentic submissions) than false positives (passing gaming attempts).`,

    // Variation 8: Context over content
    basePrompt + `

ADDITIONAL EMPHASIS:
Evaluate HOW they learned, not just WHAT they learned. The process matters more than the facts. Someone explaining their journey through a topic is more authentic than someone listing what they now know about it.`,

    // Variation 9: Combined best practices
    basePrompt + `

ADDITIONAL EMPHASIS:
Combine these key signals for authenticity detection:
1. Personal voice with specific details
2. Evidence of struggle and iteration
3. Actual hands-on application (not just theory)
4. Connection to their specific project/context
5. Absence of AI-typical formal language patterns`,

    // Variation 10: Week-over-week comparison
    basePrompt + `

ADDITIONAL EMPHASIS:
For progress scoring, require explicit connection to previous learning. Authentic learners reference "last week I...", "building on what I learned before...", "this connects to my earlier understanding of...". Isolated submissions without continuity suggest gaming.`,
  ];
}

// ============================================
// 5. OPTIMIZATION RUNNER
// ============================================

export interface OptimizationTrial {
  trial: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  promptVariation: string;
  variationDescription: string;
}

export interface OptimizationResults {
  baselineAccuracy: number;
  optimizedAccuracy: number;
  improvement: number;
  improvementPercentage: number;
  bestPrompt: string;
  bestTrialNumber: number;
  allTrials: OptimizationTrial[];
  timestamp: string;
}

const VARIATION_DESCRIPTIONS = [
  "Emphasize personal voice",
  "Focus on specifics",
  "Detect AI patterns",
  "Evidence of struggle",
  "Application emphasis",
  "Metacognition focus",
  "Stricter threshold",
  "Context over content",
  "Combined best practices",
  "Week-over-week comparison",
];

export async function runOptimization(
  dataset: TestExample[],
  basePrompt: string,
  numTrials: number = 10,
  onProgress?: (phase: string, current: number, total: number, result?: OptimizationTrial) => void
): Promise<OptimizationResults> {
  console.log("\n=== Starting Opik Agent Optimization ===\n");

  // Step 1: Run baseline evaluation
  if (onProgress) onProgress("baseline", 0, 1);
  console.log("Step 1: Running baseline evaluation...");

  const baselineResults = await evaluateTestDataset(
    dataset,
    "baseline_evaluation",
    basePrompt
  );

  console.log(`Baseline Accuracy: ${(baselineResults.accuracy * 100).toFixed(1)}%\n`);

  const allTrials: OptimizationTrial[] = [];

  // Add baseline as trial 0
  allTrials.push({
    trial: 0,
    accuracy: baselineResults.accuracy,
    precision: baselineResults.precision,
    recall: baselineResults.recall,
    f1Score: baselineResults.f1Score,
    promptVariation: basePrompt,
    variationDescription: "Baseline (no modification)",
  });

  if (onProgress) onProgress("baseline", 1, 1, allTrials[0]);

  // Step 2: Generate and test prompt variations
  console.log(`Step 2: Testing ${numTrials} prompt variations...\n`);
  const variations = generatePromptVariations(basePrompt);

  for (let i = 0; i < Math.min(numTrials, variations.length); i++) {
    if (onProgress) onProgress("optimization", i + 1, numTrials);
    console.log(`Trial ${i + 1}/${numTrials}: ${VARIATION_DESCRIPTIONS[i]}`);

    const trialResults = await evaluateTestDataset(
      dataset,
      `optimization_trial_${i + 1}`,
      variations[i]
    );

    const trial: OptimizationTrial = {
      trial: i + 1,
      accuracy: trialResults.accuracy,
      precision: trialResults.precision,
      recall: trialResults.recall,
      f1Score: trialResults.f1Score,
      promptVariation: variations[i],
      variationDescription: VARIATION_DESCRIPTIONS[i],
    };

    allTrials.push(trial);

    if (onProgress) onProgress("optimization", i + 1, numTrials, trial);

    console.log(`   Accuracy: ${(trialResults.accuracy * 100).toFixed(1)}%\n`);
  }

  // Step 3: Find best performing prompt
  const bestTrial = allTrials.reduce((best, current) =>
    current.accuracy > best.accuracy ? current : best
  );

  const improvement = bestTrial.accuracy - baselineResults.accuracy;
  const improvementPercentage = baselineResults.accuracy > 0
    ? (improvement / baselineResults.accuracy) * 100
    : 0;

  console.log("\n=== Optimization Complete ===");
  console.log(`Best trial: #${bestTrial.trial} - ${bestTrial.variationDescription}`);
  console.log(`Best accuracy: ${(bestTrial.accuracy * 100).toFixed(1)}%`);
  console.log(`Improvement: +${(improvement * 100).toFixed(1)} percentage points`);
  console.log(`Relative improvement: +${improvementPercentage.toFixed(1)}%\n`);

  return {
    baselineAccuracy: baselineResults.accuracy,
    optimizedAccuracy: bestTrial.accuracy,
    improvement,
    improvementPercentage,
    bestPrompt: bestTrial.promptVariation,
    bestTrialNumber: bestTrial.trial,
    allTrials,
    timestamp: new Date().toISOString(),
  };
}

// ============================================
// 6. HELPER FUNCTIONS
// ============================================

export function getOpikDashboardUrl(): string {
  const workspace = process.env.OPIK_WORKSPACE || "stakecommit";
  return `https://www.comet.com/opik/${workspace}`;
}

export function getTraceUrl(traceId: string): string {
  const workspace = process.env.OPIK_WORKSPACE || "stakecommit";
  return `https://www.comet.com/opik/${workspace}/traces/${traceId}`;
}
