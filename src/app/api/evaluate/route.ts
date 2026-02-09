import { NextRequest, NextResponse } from "next/server";
import { evaluateWithTracing, getTraceUrl } from "@/lib/opik/traced-evaluator";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { proofText, weekNumber = 1, learningGoal } = body;

    // Validate input
    if (!proofText || typeof proofText !== "string") {
      return NextResponse.json(
        { error: "proofText is required and must be a string" },
        { status: 400 }
      );
    }

    if (proofText.length < 50) {
      return NextResponse.json(
        { error: "proofText must be at least 50 characters" },
        { status: 400 }
      );
    }

    if (proofText.length > 10000) {
      return NextResponse.json(
        { error: "proofText must be less than 10,000 characters" },
        { status: 400 }
      );
    }

    // Run evaluation with Opik tracing
    const { result, traceId } = await evaluateWithTracing({
      proofText,
      weekNumber: Number(weekNumber),
      learningGoal,
    });

    // Transform result to match frontend expectations
    const dimensions = [
      { name: "Authenticity", score: result.authenticity.score, feedback: result.authenticity.reasoning },
      { name: "Depth", score: result.depth.score, feedback: result.depth.reasoning },
      { name: "Application", score: result.application.score, feedback: result.application.reasoning },
      { name: "Progress", score: result.progress.score, feedback: result.progress.reasoning },
    ];

    // Calculate overall feedback based on pass/fail
    const overallFeedback = result.passed
      ? "Great work! Your learning proof demonstrates genuine understanding and effort. Keep up the momentum!"
      : "Your submission shows some effort, but needs more depth or authenticity. Focus on demonstrating real understanding and application of concepts.";

    // Return result with trace URL in format frontend expects
    return NextResponse.json({
      passed: result.passed,
      overallScore: result.overall,
      overallFeedback,
      dimensions,
      traceId,
      traceUrl: getTraceUrl(traceId),
    });
  } catch (error) {
    console.error("Evaluation error:", error);

    // Check for specific error types
    if (error instanceof Error) {
      if (error.message.includes("API key")) {
        return NextResponse.json(
          { error: "API configuration error. Please check environment variables." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      { error: "Failed to evaluate learning proof. Please try again." },
      { status: 500 }
    );
  }
}
