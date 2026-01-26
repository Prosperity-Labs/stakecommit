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

    // Return result with trace URL
    return NextResponse.json({
      ...result,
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
