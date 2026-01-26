"use client";

import { EvaluationResult } from "@/lib/ai/types";

interface Props {
  result: EvaluationResult & { traceUrl?: string };
}

function ScoreBar({ score, label }: { score: number; label: string }) {
  const getColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 40) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="font-medium capitalize">{label}</span>
        <span className="font-bold">{score}/100</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${getColor(score)} transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

function DimensionCard({
  title,
  score,
  reasoning,
}: {
  title: string;
  score: number;
  reasoning: string;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
      <ScoreBar score={score} label={title} />
      <p className="text-sm text-gray-600">{reasoning}</p>
    </div>
  );
}

export default function EvaluationResults({ result }: Props) {
  return (
    <div className="space-y-6">
      {/* Overall Result */}
      <div
        className={`p-6 rounded-xl text-center ${
          result.passed
            ? "bg-green-50 border-2 border-green-500"
            : "bg-red-50 border-2 border-red-500"
        }`}
      >
        <div
          className={`text-6xl font-bold ${
            result.passed ? "text-green-600" : "text-red-600"
          }`}
        >
          {result.overall}
        </div>
        <div
          className={`text-xl font-semibold mt-2 ${
            result.passed ? "text-green-700" : "text-red-700"
          }`}
        >
          {result.passed ? "PASSED" : "NEEDS IMPROVEMENT"}
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Week {result.weekNumber} Evaluation
        </p>
      </div>

      {/* Dimension Scores */}
      <div className="grid gap-4 md:grid-cols-2">
        <DimensionCard
          title="Authenticity"
          score={result.authenticity.score}
          reasoning={result.authenticity.reasoning}
        />
        <DimensionCard
          title="Depth"
          score={result.depth.score}
          reasoning={result.depth.reasoning}
        />
        <DimensionCard
          title="Application"
          score={result.application.score}
          reasoning={result.application.reasoning}
        />
        <DimensionCard
          title="Progress"
          score={result.progress.score}
          reasoning={result.progress.reasoning}
        />
      </div>

      {/* Passing Criteria */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="font-semibold text-gray-700 mb-2">Passing Criteria</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li
            className={
              result.overall >= 70 ? "text-green-600" : "text-red-600"
            }
          >
            {result.overall >= 70 ? "✓" : "✗"} Overall score {">"}= 70 (got{" "}
            {result.overall})
          </li>
          <li
            className={
              result.authenticity.score >= 60
                ? "text-green-600"
                : "text-red-600"
            }
          >
            {result.authenticity.score >= 60 ? "✓" : "✗"} Authenticity {">="}
            60 (got {result.authenticity.score})
          </li>
          <li
            className={
              result.depth.score >= 50 &&
              result.application.score >= 50 &&
              result.progress.score >= 50
                ? "text-green-600"
                : "text-red-600"
            }
          >
            {result.depth.score >= 50 &&
            result.application.score >= 50 &&
            result.progress.score >= 50
              ? "✓"
              : "✗"}{" "}
            No dimension below 50
          </li>
        </ul>
      </div>

      {/* Opik Trace Link */}
      {result.traceUrl && (
        <div className="text-center">
          <a
            href={result.traceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            View detailed trace in Opik
          </a>
        </div>
      )}

      {/* Timestamp */}
      <p className="text-xs text-gray-400 text-center">
        Evaluated at {new Date(result.evaluatedAt).toLocaleString()}
      </p>
    </div>
  );
}
