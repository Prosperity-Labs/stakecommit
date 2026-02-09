import { NextRequest, NextResponse } from "next/server";
import { testDataset } from "@/lib/data/test-dataset";
import {
  runOptimizationWithSDK,
  runExperiment,
  setupDataset,
  PROMPT_VARIATIONS,
} from "@/lib/opik/experiment-runner";
import { EVALUATION_PROMPT } from "@/lib/ai/prompts";

// Run full optimization using official Opik SDK (baseline + 10 trials)
// This properly registers experiments in Opik's Evaluation section
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const {
      numTrials = 10,
      maxExamples, // Optionally limit examples for faster testing
      useSDK = true, // Use new SDK-based approach by default
    } = body;

    console.log(`\nStarting optimization with ${numTrials} trials...`);
    console.log(`Using ${useSDK ? "official Opik SDK" : "legacy"} approach`);

    if (useSDK) {
      // Ensure dataset is set up in Opik
      await setupDataset();

      // Run optimization with official SDK
      const results = await runOptimizationWithSDK(numTrials, maxExamples);

      return NextResponse.json({
        success: true,
        results: {
          baselineAccuracy: results.baselineAccuracy,
          optimizedAccuracy: results.optimizedAccuracy,
          improvement: results.improvement,
          improvementPercentage: results.improvementPercentage,
          bestTrialNumber: results.bestTrialNumber,
          timestamp: results.timestamp,
          trials: results.allTrials.map((t) => ({
            trial: t.trial,
            accuracy: t.accuracy,
            description: t.name,
            experimentId: t.experimentId,
          })),
        },
        dashboardUrl: `https://www.comet.com/opik/${process.env.OPIK_WORKSPACE || "stakecommit"}`,
        method: "opik-sdk",
      });
    } else {
      // Legacy approach (for comparison)
      const { runOptimization } = await import("@/lib/opik/setup");
      const dataset = maxExamples
        ? testDataset.slice(0, maxExamples)
        : testDataset;

      const results = await runOptimization(dataset, EVALUATION_PROMPT, numTrials);

      return NextResponse.json({
        success: true,
        results: {
          baselineAccuracy: results.baselineAccuracy,
          optimizedAccuracy: results.optimizedAccuracy,
          improvement: results.improvement,
          improvementPercentage: results.improvementPercentage,
          bestTrialNumber: results.bestTrialNumber,
          timestamp: results.timestamp,
          trials: results.allTrials.map((t) => ({
            trial: t.trial,
            accuracy: t.accuracy,
            precision: t.precision,
            recall: t.recall,
            f1Score: t.f1Score,
            description: t.variationDescription,
          })),
        },
        dashboardUrl: `https://www.comet.com/opik/${process.env.OPIK_WORKSPACE || "stakecommit"}`,
        method: "legacy",
      });
    }
  } catch (error) {
    console.error("Optimization error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to run optimization",
        stack: error instanceof Error ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}

// Run a single experiment trial using official Opik SDK
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { trialNumber, maxExamples } = body;

    if (trialNumber === undefined || trialNumber < 0 || trialNumber > 10) {
      return NextResponse.json(
        { success: false, error: "trialNumber must be between 0 and 10" },
        { status: 400 }
      );
    }

    // Ensure dataset exists
    await setupDataset();

    const variationDescriptions = [
      "Baseline (no modification)",
      ...PROMPT_VARIATIONS.map((v) => v.name),
    ];

    const experimentName =
      trialNumber === 0
        ? "baseline_evaluation"
        : `optimization_trial_${trialNumber}`;

    const prompt =
      trialNumber === 0
        ? EVALUATION_PROMPT
        : EVALUATION_PROMPT + PROMPT_VARIATIONS[trialNumber - 1].suffix;

    console.log(`\nRunning trial ${trialNumber}: ${variationDescriptions[trialNumber]}...`);

    const result = await runExperiment(experimentName, prompt, maxExamples);

    return NextResponse.json({
      success: true,
      trial: {
        trialNumber,
        description: variationDescriptions[trialNumber],
        accuracy: result.accuracy,
        totalExamples: result.totalItems,
        correctPredictions: result.correctPredictions,
        experimentName: result.experimentName,
        experimentId: result.experimentId,
      },
      dashboardUrl: `https://www.comet.com/opik/${process.env.OPIK_WORKSPACE || "stakecommit"}`,
    });
  } catch (error) {
    console.error("Single trial error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to run trial",
      },
      { status: 500 }
    );
  }
}

// Setup dataset in Opik (call this once before running experiments)
export async function PATCH() {
  try {
    console.log("Setting up dataset in Opik...");
    await setupDataset();

    return NextResponse.json({
      success: true,
      message: "Dataset created/updated in Opik",
      datasetName: "stakecommit-test-20",
      itemCount: testDataset.length,
    });
  } catch (error) {
    console.error("Dataset setup error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to setup dataset",
      },
      { status: 500 }
    );
  }
}

// Get optimization status/info
export async function GET() {
  return NextResponse.json({
    totalTrials: 11, // baseline + 10 variations
    datasetSize: testDataset.length,
    datasetName: "stakecommit-test-20",
    variationDescriptions: [
      "Baseline (no modification)",
      ...PROMPT_VARIATIONS.map((v) => v.name),
    ],
    estimatedTimePerTrial: "3-5 minutes per trial with 20 examples",
    features: {
      sdkExperiments: true,
      datasetIntegration: true,
      customMetrics: ["accuracy", "authenticity_score", "depth_score", "application_score", "progress_score", "overall_score"],
    },
  });
}
