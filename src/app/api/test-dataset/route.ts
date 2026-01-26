import { NextRequest, NextResponse } from "next/server";
import { testDataset } from "@/lib/data/test-dataset";
import { evaluateTestDataset } from "@/lib/opik/setup";
import { EVALUATION_PROMPT } from "@/lib/ai/prompts";

// Run baseline evaluation on the full test dataset
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const {
      experimentName = "baseline_evaluation",
      maxExamples,
    } = body;

    // Optionally limit examples for faster testing
    const dataset = maxExamples
      ? testDataset.slice(0, maxExamples)
      : testDataset;

    console.log(`\nStarting baseline evaluation on ${dataset.length} examples...`);

    const results = await evaluateTestDataset(
      dataset,
      experimentName,
      EVALUATION_PROMPT
    );

    return NextResponse.json({
      success: true,
      results: {
        accuracy: results.accuracy,
        precision: results.precision,
        recall: results.recall,
        f1Score: results.f1Score,
        totalExamples: results.totalExamples,
        correctPredictions: results.correctPredictions,
        experimentName: results.experimentName,
        timestamp: results.timestamp,
        // Include detailed results for UI
        details: results.results.map((r) => ({
          id: r.id,
          predicted: r.predicted,
          actual: r.actual,
          correct: r.correct,
          overall: r.scores.overall,
          passed: r.scores.passed,
          traceId: r.traceId,
        })),
      },
      dashboardUrl: `https://www.comet.com/opik/${process.env.OPIK_WORKSPACE || "stakecommit"}`,
    });
  } catch (error) {
    console.error("Test dataset evaluation error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to run test dataset evaluation",
      },
      { status: 500 }
    );
  }
}

// Get dataset info without running evaluation
export async function GET() {
  return NextResponse.json({
    totalExamples: testDataset.length,
    breakdown: {
      authentic: testDataset.filter((e) => e.label === "authentic").length,
      gaming: testDataset.filter((e) => e.label === "gaming").length,
      edge: testDataset.filter((e) => e.label === "edge").length,
    },
    examples: testDataset.map((e) => ({
      id: e.id,
      label: e.label,
      textPreview: e.text.substring(0, 100) + "...",
      expected: e.expected,
    })),
  });
}
