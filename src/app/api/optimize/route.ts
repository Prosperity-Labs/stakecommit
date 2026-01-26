import { NextRequest, NextResponse } from "next/server";
import { testDataset } from "@/lib/data/test-dataset";
import { runOptimization, evaluateTestDataset, generatePromptVariations } from "@/lib/opik/setup";
import { EVALUATION_PROMPT } from "@/lib/ai/prompts";

// Run full optimization (baseline + 10 trials)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const {
      numTrials = 10,
      maxExamples, // Optionally limit examples for faster testing
    } = body;

    // Optionally limit examples
    const dataset = maxExamples
      ? testDataset.slice(0, maxExamples)
      : testDataset;

    console.log(`\nStarting optimization with ${numTrials} trials on ${dataset.length} examples...`);

    const results = await runOptimization(
      dataset,
      EVALUATION_PROMPT,
      numTrials
    );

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
    });
  } catch (error) {
    console.error("Optimization error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to run optimization",
      },
      { status: 500 }
    );
  }
}

// Run a single optimization trial (for incremental UI updates)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      trialNumber,
      maxExamples,
    } = body;

    if (trialNumber === undefined || trialNumber < 0 || trialNumber > 10) {
      return NextResponse.json(
        { success: false, error: "trialNumber must be between 0 and 10" },
        { status: 400 }
      );
    }

    const dataset = maxExamples
      ? testDataset.slice(0, maxExamples)
      : testDataset;

    const variations = generatePromptVariations(EVALUATION_PROMPT);
    const variationDescriptions = [
      "Baseline (no modification)",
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

    const promptToUse = trialNumber === 0 ? EVALUATION_PROMPT : variations[trialNumber - 1];
    const experimentName = trialNumber === 0
      ? "baseline_evaluation"
      : `optimization_trial_${trialNumber}`;

    console.log(`\nRunning trial ${trialNumber}: ${variationDescriptions[trialNumber]}...`);

    const results = await evaluateTestDataset(
      dataset,
      experimentName,
      promptToUse
    );

    return NextResponse.json({
      success: true,
      trial: {
        trialNumber,
        description: variationDescriptions[trialNumber],
        accuracy: results.accuracy,
        precision: results.precision,
        recall: results.recall,
        f1Score: results.f1Score,
        totalExamples: results.totalExamples,
        correctPredictions: results.correctPredictions,
        experimentName: results.experimentName,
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

// Get optimization status/info
export async function GET() {
  const variations = generatePromptVariations(EVALUATION_PROMPT);

  return NextResponse.json({
    totalTrials: 11, // baseline + 10 variations
    datasetSize: testDataset.length,
    variationDescriptions: [
      "Baseline (no modification)",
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
    ],
    estimatedTimePerTrial: "3-5 minutes per trial with 20 examples",
  });
}
