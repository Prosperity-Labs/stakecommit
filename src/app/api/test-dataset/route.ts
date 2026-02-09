import { NextRequest, NextResponse } from "next/server";
import { testDataset } from "@/lib/data/test-dataset";
import { runExperiment, setupDataset } from "@/lib/opik/experiment-runner";
import { EVALUATION_PROMPT } from "@/lib/ai/prompts";

// Run baseline evaluation on the test dataset using official Opik SDK
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const {
      experimentName = "baseline_evaluation",
      maxExamples,
      useSDK = true,
    } = body;

    console.log(`\nStarting baseline evaluation...`);
    console.log(`Using ${useSDK ? "official Opik SDK" : "legacy"} approach`);

    if (useSDK) {
      // Ensure dataset is set up in Opik
      await setupDataset();

      // Run experiment with official SDK
      const result = await runExperiment(experimentName, EVALUATION_PROMPT, maxExamples);

      // Extract detailed results for UI compatibility
      const details = result.testResults.map((r: {
        testCase: { datasetItemId: string; traceId: string };
        scoreResults: Array<{ name: string; value: number }>;
      }) => {
        const accuracyScore = r.scoreResults.find((s) => s.name === "accuracy");
        const overallScore = r.scoreResults.find((s) => s.name === "overall_score");

        return {
          id: r.testCase?.datasetItemId || "unknown",
          predicted: accuracyScore?.value === 1.0 ? "correct" : "incorrect",
          actual: "unknown", // Dataset item details not available in result
          correct: accuracyScore?.value === 1.0,
          overall: Math.round((overallScore?.value || 0) * 100),
          passed: accuracyScore?.value === 1.0,
          traceId: r.testCase?.traceId,
        };
      });

      return NextResponse.json({
        success: true,
        results: {
          accuracy: result.accuracy,
          totalExamples: result.totalItems,
          correctPredictions: result.correctPredictions,
          experimentName: result.experimentName,
          experimentId: result.experimentId,
          timestamp: new Date().toISOString(),
          details,
        },
        dashboardUrl: `https://www.comet.com/opik/${process.env.OPIK_WORKSPACE || "stakecommit"}`,
        method: "opik-sdk",
      });
    } else {
      // Legacy approach
      const { evaluateTestDataset } = await import("@/lib/opik/setup");

      const dataset = maxExamples
        ? testDataset.slice(0, maxExamples)
        : testDataset;

      const results = await evaluateTestDataset(dataset, experimentName, EVALUATION_PROMPT);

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
        method: "legacy",
      });
    }
  } catch (error) {
    console.error("Test dataset evaluation error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to run test dataset evaluation",
        stack: error instanceof Error ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}

// Get dataset info without running evaluation
export async function GET() {
  return NextResponse.json({
    totalExamples: testDataset.length,
    datasetName: "stakecommit-test-20",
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
