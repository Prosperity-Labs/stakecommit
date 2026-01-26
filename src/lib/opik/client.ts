// StakeCommit Opik Client
// Real Opik Cloud integration for evaluation observability

export const OPIK_PROJECT = "stakecommit";

const OPIK_API_BASE = "https://www.comet.com/opik/api";

interface TraceInput {
  name: string;
  input: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

interface TraceData {
  id: string;
  name: string;
  input: Record<string, unknown>;
  output?: Record<string, unknown>;
  metadata: Record<string, unknown>;
  status: "running" | "success" | "error";
  feedbackScores?: Array<{ name: string; value: number }>;
  startTime: Date;
  endTime?: Date;
}

interface Trace extends TraceData {
  update: (data: {
    output?: unknown;
    feedback_scores?: Array<{ name: string; value: number }>;
  }) => void;
  end: (data?: { status?: "success" | "error"; error?: string }) => Promise<void>;
}

// UUID v7 generation (time-ordered, required by Opik API)
function generateUUIDv7(): string {
  const timestamp = Date.now();

  // Convert timestamp to hex (48 bits = 12 hex chars)
  const timestampHex = timestamp.toString(16).padStart(12, "0");

  // Generate random bytes for the rest
  const randomHex = Array.from({ length: 20 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join("");

  // Construct UUID v7: tttttttt-tttt-7xxx-yxxx-xxxxxxxxxxxx
  // - First 48 bits (12 hex): timestamp
  // - Next 4 bits: version (7)
  // - Next 12 bits: random
  // - Next 2 bits: variant (10)
  // - Next 62 bits: random
  const uuid = [
    timestampHex.slice(0, 8),
    timestampHex.slice(8, 12),
    "7" + randomHex.slice(0, 3),
    ((parseInt(randomHex.slice(3, 4), 16) & 0x3) | 0x8).toString(16) +
      randomHex.slice(4, 7),
    randomHex.slice(7, 19),
  ].join("-");

  return uuid;
}

// Send trace to Opik Cloud API
async function sendTraceToOpik(traceData: TraceData): Promise<void> {
  const apiKey = process.env.OPIK_API_KEY;
  const workspace = process.env.OPIK_WORKSPACE;

  if (!apiKey || !workspace) {
    console.warn("⚠️ Opik API key or workspace not configured. Trace not sent.");
    return;
  }

  try {
    // Create the trace in Opik (batch endpoint)
    const response = await fetch(`${OPIK_API_BASE}/v1/private/traces/batch`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "authorization": apiKey,  // No "Bearer" prefix for Opik
        "Comet-Workspace": workspace,
      },
      body: JSON.stringify({
        traces: [
          {
            id: traceData.id,
            name: traceData.name,
            project_name: OPIK_PROJECT,
            start_time: traceData.startTime.toISOString(),
            end_time: traceData.endTime?.toISOString() || traceData.startTime.toISOString(),
            input: traceData.input,
            output: traceData.output,
            metadata: traceData.metadata,
            tags: [traceData.status],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Opik API error:", response.status, errorText);
    } else {
      console.log("✅ Trace sent to Opik:", traceData.id);
    }
  } catch (error) {
    console.error("Failed to send trace to Opik:", error);
  }
}

// Create a new trace
export function trace(input: TraceInput): Trace {
  const traceId = generateUUIDv7();

  const traceData: TraceData = {
    id: traceId,
    name: input.name,
    input: input.input,
    metadata: {
      ...input.metadata,
      project: OPIK_PROJECT,
    },
    status: "running",
    startTime: new Date(),
  };

  const traceObj: Trace = {
    ...traceData,
    update(data) {
      if (data.output) {
        traceData.output = data.output as Record<string, unknown>;
      }
      if (data.feedback_scores) {
        traceData.feedbackScores = data.feedback_scores;
      }
    },
    async end(data) {
      traceData.status = data?.status || "success";
      traceData.endTime = new Date();

      // Log trace locally
      console.log("📊 Opik Trace:", {
        id: traceData.id,
        name: traceData.name,
        status: traceData.status,
        duration: traceData.endTime.getTime() - traceData.startTime.getTime(),
        scores: traceData.feedbackScores,
      });

      // Send to Opik Cloud
      await sendTraceToOpik(traceData);
    },
  };

  return traceObj;
}

// Opik client singleton
export const opikClient = {
  trace,
};

// Helper to create a trace for evaluations
export function createEvaluationTrace(input: {
  proofText: string;
  weekNumber: number;
  learningGoal?: string;
}) {
  return trace({
    name: "learning_evaluation",
    input,
    metadata: {
      weekNumber: input.weekNumber,
      timestamp: new Date().toISOString(),
      model: "claude-opus-4-5-20251101",
    },
  });
}
