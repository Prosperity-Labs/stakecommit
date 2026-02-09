// lib/opik/experiment-runner.ts
// Run experiments using official Opik SDK evaluate() function

import { evaluate, EvaluationTask } from "opik";
import Anthropic from "@anthropic-ai/sdk";
import { getDataset, DatasetItem } from "./dataset-setup";
import { getAllMetrics } from "./custom-metrics";
import { EVALUATION_PROMPT, buildEvaluationMessage } from "../ai/prompts";
import { EvaluationResult } from "../ai/types";

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * Evaluate a single learning proof with a given prompt
 */
async function evaluateLearningProof(
  proofText: string,
  systemPrompt: string
): Promise<EvaluationResult> {
  const response = await anthropic.messages.create({
    model: "claude-opus-4-5-20251101",
    max_tokens: 2000,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: buildEvaluationMessage(proofText, 1), // Week 1 for test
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

  return {
    authenticity: rawResult.authenticity,
    depth: rawResult.depth,
    application: rawResult.application,
    progress: rawResult.progress,
    overall: rawResult.overall,
    passed: rawResult.passed,
    evaluatedAt: new Date().toISOString(),
    weekNumber: 1,
  };
}

/**
 * Create an evaluation task for the Opik SDK
 */
function createEvaluationTask(
  systemPrompt: string
): EvaluationTask<DatasetItem> {
  return async (datasetItem: DatasetItem) => {
    const result = await evaluateLearningProof(datasetItem.input, systemPrompt);
    return { output: result };
  };
}

/**
 * Run a single experiment with the official Opik SDK
 * This properly registers the experiment in Opik's Evaluation section
 */
export async function runExperiment(
  experimentName: string,
  systemPrompt: string = EVALUATION_PROMPT,
  maxItems?: number
) {
  console.log(`\nRunning experiment: ${experimentName}`);

  // Get the dataset
  const dataset = await getDataset();

  // Create the evaluation task
  const task = createEvaluationTask(systemPrompt);

  // Run evaluation with official SDK
  const result = await evaluate({
    dataset,
    experimentName,
    task,
    scoringMetrics: getAllMetrics(),
    nbSamples: maxItems, // Limit items if specified
    projectName: "stakecommit",
  });

  console.log(`Experiment "${experimentName}" complete`);
  console.log(`  Experiment ID: ${result.experimentId}`);
  console.log(`  Total test cases: ${result.testResults.length}`);

  // Calculate accuracy from results
  const correct = result.testResults.filter((r: { scoreResults: Array<{ name: string; value: number }> }) => {
    const accuracyScore = r.scoreResults.find((s) => s.name === "accuracy");
    return accuracyScore?.value === 1.0;
  }).length;

  const accuracy = correct / result.testResults.length;

  console.log(`  Accuracy: ${(accuracy * 100).toFixed(1)}%`);

  return {
    experimentId: result.experimentId,
    experimentName,
    accuracy,
    totalItems: result.testResults.length,
    correctPredictions: correct,
    testResults: result.testResults,
  };
}

/**
 * Prompt variations for optimization
 */
export const PROMPT_VARIATIONS = [
  {
    name: "Emphasize personal voice",
    suffix: `

ADDITIONAL EMPHASIS:
Pay special attention to personal voice and unique struggles. Genuine learners share their confusion, mistakes, and "aha" moments. Gaming attempts are often too polished or generic.`,
  },
  {
    name: "Focus on specifics",
    suffix: `

ADDITIONAL EMPHASIS:
Require specific examples, not generic statements. Real learning includes concrete details: specific tools, exact errors encountered, particular concepts that were confusing. Vague submissions should score lower on authenticity.`,
  },
  {
    name: "Detect AI patterns",
    suffix: `

ADDITIONAL EMPHASIS:
Watch carefully for AI-typical language patterns: "In conclusion", "Furthermore", "It's important to note", overly formal academic tone, perfect grammar without personality. These are strong indicators of gaming.`,
  },
  {
    name: "Evidence of struggle",
    suffix: `

ADDITIONAL EMPHASIS:
Genuine learning includes confusion, mistakes, and iteration. Look for evidence of struggle: "I thought X but realized Y", "my first attempt failed because...", "I'm still confused about...". Perfect understanding without struggle is suspicious.`,
  },
  {
    name: "Application emphasis",
    suffix: `

ADDITIONAL EMPHASIS:
Highly weight actual building, coding, or experimenting over just reading. The application score should be near zero if they only describe reading/watching without hands-on work. Look for: code snippets, project descriptions, experiment results.`,
  },
  {
    name: "Metacognition focus",
    suffix: `

ADDITIONAL EMPHASIS:
Look for reflection on the learning process itself (metacognition). Authentic learners often comment on HOW they learn, not just WHAT they learned. Examples: "I learn better by...", "I realized my study method was wrong...", "breaking this into chunks helped me..."`,
  },
  {
    name: "Stricter threshold",
    suffix: `

ADDITIONAL EMPHASIS:
Be stricter in your evaluation. When in doubt, err on the side of lower scores. Anything that seems questionable should fail authenticity. It's better to have false negatives (failing authentic submissions) than false positives (passing gaming attempts).`,
  },
  {
    name: "Context over content",
    suffix: `

ADDITIONAL EMPHASIS:
Evaluate HOW they learned, not just WHAT they learned. The process matters more than the facts. Someone explaining their journey through a topic is more authentic than someone listing what they now know about it.`,
  },
  {
    name: "Combined best practices",
    suffix: `

ADDITIONAL EMPHASIS:
Combine these key signals for authenticity detection:
1. Personal voice with specific details
2. Evidence of struggle and iteration
3. Actual hands-on application (not just theory)
4. Connection to their specific project/context
5. Absence of AI-typical formal language patterns`,
  },
  {
    name: "Week-over-week comparison",
    suffix: `

ADDITIONAL EMPHASIS:
For progress scoring, require explicit connection to previous learning. Authentic learners reference "last week I...", "building on what I learned before...", "this connects to my earlier understanding of...". Isolated submissions without continuity suggest gaming.`,
  },
];

export interface OptimizationResult {
  baselineAccuracy: number;
  optimizedAccuracy: number;
  improvement: number;
  improvementPercentage: number;
  bestTrialNumber: number;
  bestTrialName: string;
  timestamp: string;
  allTrials: Array<{
    trial: number;
    name: string;
    accuracy: number;
    experimentId: string;
  }>;
}

/**
 * Run full optimization: baseline + all prompt variations
 * Each trial is registered as a proper Opik experiment
 */
export async function runOptimizationWithSDK(
  numTrials: number = 10,
  maxItems?: number,
  onProgress?: (phase: string, current: number, total: number) => void
): Promise<OptimizationResult> {
  console.log("\n=== Starting Opik Optimization with SDK ===\n");

  const allTrials: Array<{
    trial: number;
    name: string;
    accuracy: number;
    experimentId: string;
  }> = [];

  // Step 1: Run baseline
  if (onProgress) onProgress("baseline", 0, 1);
  console.log("Step 1: Running baseline evaluation...");

  const baselineResult = await runExperiment(
    "baseline_evaluation",
    EVALUATION_PROMPT,
    maxItems
  );

  allTrials.push({
    trial: 0,
    name: "Baseline",
    accuracy: baselineResult.accuracy,
    experimentId: baselineResult.experimentId,
  });

  if (onProgress) onProgress("baseline", 1, 1);

  // Step 2: Run optimization trials
  const trialsToRun = Math.min(numTrials, PROMPT_VARIATIONS.length);
  console.log(`\nStep 2: Running ${trialsToRun} optimization trials...\n`);

  for (let i = 0; i < trialsToRun; i++) {
    if (onProgress) onProgress("optimization", i + 1, trialsToRun);

    const variation = PROMPT_VARIATIONS[i];
    const experimentName = `optimization_trial_${i + 1}`;
    const prompt = EVALUATION_PROMPT + variation.suffix;

    console.log(`Trial ${i + 1}/${trialsToRun}: ${variation.name}`);

    const trialResult = await runExperiment(experimentName, prompt, maxItems);

    allTrials.push({
      trial: i + 1,
      name: variation.name,
      accuracy: trialResult.accuracy,
      experimentId: trialResult.experimentId,
    });

    // Small delay to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  // Step 3: Find best result
  const bestTrial = allTrials.reduce((best, current) =>
    current.accuracy > best.accuracy ? current : best
  );

  const improvement = bestTrial.accuracy - baselineResult.accuracy;
  const improvementPercentage =
    baselineResult.accuracy > 0
      ? (improvement / baselineResult.accuracy) * 100
      : 0;

  console.log("\n=== Optimization Complete ===");
  console.log(`Baseline: ${(baselineResult.accuracy * 100).toFixed(1)}%`);
  console.log(`Best: ${(bestTrial.accuracy * 100).toFixed(1)}% (Trial #${bestTrial.trial}: ${bestTrial.name})`);
  console.log(`Improvement: +${(improvement * 100).toFixed(1)} percentage points`);

  return {
    baselineAccuracy: baselineResult.accuracy,
    optimizedAccuracy: bestTrial.accuracy,
    improvement,
    improvementPercentage,
    bestTrialNumber: bestTrial.trial,
    bestTrialName: bestTrial.name,
    timestamp: new Date().toISOString(),
    allTrials,
  };
}

/**
 * Setup the dataset (run once before experiments)
 */
export { setupDataset } from "./dataset-setup";
