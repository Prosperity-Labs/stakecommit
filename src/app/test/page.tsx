"use client";

import { useState } from "react";
import Link from "next/link";
import { testDataset, TestExample } from "../../../datasets/stakecommit-test-dataset";

interface EvaluationResult {
  id: string;
  label: string;
  expected: TestExample["expected_scores"];
  actual: {
    authenticity: number;
    depth: number;
    application: number;
    progress: number;
    overall: number;
    passed: boolean;
  } | null;
  error?: string;
  status: "pending" | "running" | "complete" | "error";
}

export default function TestPage() {
  const [results, setResults] = useState<EvaluationResult[]>(
    testDataset.map((ex) => ({
      id: ex.id,
      label: ex.label,
      expected: ex.expected_scores,
      actual: null,
      status: "pending",
    }))
  );
  const [isRunning, setIsRunning] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stats, setStats] = useState({ total: 0, correct: 0, avgDiff: 0 });

  const runSingleTest = async (index: number) => {
    const example = testDataset[index];

    setResults((prev) =>
      prev.map((r, i) => (i === index ? { ...r, status: "running" } : r))
    );

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          learningGoal: "Knowledge Graphs + Cognitive Neuroscience",
          weekNumber: 1,
          totalWeeks: 4,
          proofText: example.text,
          previousProofs: [],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Evaluation failed");
      }

      const actual = {
        authenticity: data.dimensions?.find((d: any) => d.name === "Authenticity")?.score || 0,
        depth: data.dimensions?.find((d: any) => d.name === "Depth")?.score || 0,
        application: data.dimensions?.find((d: any) => d.name === "Application")?.score || 0,
        progress: data.dimensions?.find((d: any) => d.name === "Progress")?.score || 0,
        overall: data.overallScore || 0,
        passed: data.passed || false,
      };

      setResults((prev) =>
        prev.map((r, i) => (i === index ? { ...r, actual, status: "complete" } : r))
      );

      return actual;
    } catch (err) {
      setResults((prev) =>
        prev.map((r, i) =>
          i === index
            ? { ...r, error: err instanceof Error ? err.message : "Unknown error", status: "error" }
            : r
        )
      );
      return null;
    }
  };

  const runAllTests = async () => {
    setIsRunning(true);
    let correct = 0;
    let totalDiff = 0;
    let count = 0;

    for (let i = 0; i < testDataset.length; i++) {
      setCurrentIndex(i);
      const actual = await runSingleTest(i);

      if (actual) {
        const expected = testDataset[i].expected_scores;
        const avgExpected = (expected.authenticity + expected.depth + expected.application + expected.progress) / 4;
        const avgActual = (actual.authenticity + actual.depth + actual.application + actual.progress) / 4;

        const diff = Math.abs(avgExpected - avgActual);
        totalDiff += diff;
        count++;

        // Consider "correct" if within 20 points on average
        if (diff < 20) correct++;
      }

      // Small delay to avoid rate limiting
      await new Promise((r) => setTimeout(r, 1000));
    }

    setStats({
      total: count,
      correct,
      avgDiff: count > 0 ? totalDiff / count : 0,
    });
    setIsRunning(false);
  };

  const getScoreColor = (actual: number, expected: number) => {
    const diff = Math.abs(actual - expected);
    if (diff < 10) return "text-green-600";
    if (diff < 20) return "text-yellow-600";
    return "text-red-600";
  };

  const completedCount = results.filter((r) => r.status === "complete").length;
  const errorCount = results.filter((r) => r.status === "error").length;

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">StakeCommit</Link>
          <span className="text-sm text-gray-500">Test Suite</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Link href="/" className="text-gray-600 hover:text-black mb-6 inline-block">
          ← Back
        </Link>

        <h1 className="text-4xl font-bold mb-2">Evaluation Test Suite</h1>
        <p className="text-gray-600 mb-8">
          Run all 20 test examples through Claude AI evaluation and compare to expected scores.
        </p>

        {/* Control Panel */}
        <div className="border-2 border-black p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold">Test Dataset</h2>
              <p className="text-sm text-gray-600">
                8 authentic, 8 gaming attempts, 4 edge cases
              </p>
            </div>
            <button
              onClick={runAllTests}
              disabled={isRunning}
              className="bg-black text-white px-6 py-3 font-bold hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isRunning ? `Running ${currentIndex + 1}/${testDataset.length}...` : "Run All Tests"}
            </button>
          </div>

          {/* Progress Bar */}
          {isRunning && (
            <div className="w-full bg-gray-200 h-2 mb-4">
              <div
                className="bg-black h-2 transition-all"
                style={{ width: `${((currentIndex + 1) / testDataset.length) * 100}%` }}
              />
            </div>
          )}

          {/* Stats */}
          {stats.total > 0 && (
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold">{completedCount}/{testDataset.length}</div>
                <div className="text-sm text-gray-500">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{stats.correct}/{stats.total}</div>
                <div className="text-sm text-gray-500">Within 20pts</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{stats.avgDiff.toFixed(1)}</div>
                <div className="text-sm text-gray-500">Avg Diff</div>
              </div>
            </div>
          )}
        </div>

        {/* Results Table */}
        <div className="border-2 border-gray-300">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Label</th>
                <th className="p-3 text-center">Auth</th>
                <th className="p-3 text-center">Depth</th>
                <th className="p-3 text-center">App</th>
                <th className="p-3 text-center">Prog</th>
                <th className="p-3 text-center">Overall</th>
                <th className="p-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result, idx) => (
                <tr key={result.id} className="border-t border-gray-200">
                  <td className="p-3 font-mono text-xs">{result.id}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 text-xs font-bold ${
                        result.label === "authentic"
                          ? "bg-green-100 text-green-700"
                          : result.label === "gaming"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {result.label}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <div className="text-gray-400 text-xs">exp: {result.expected.authenticity}</div>
                    {result.actual && (
                      <div className={`font-bold ${getScoreColor(result.actual.authenticity, result.expected.authenticity)}`}>
                        {result.actual.authenticity}
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-center">
                    <div className="text-gray-400 text-xs">exp: {result.expected.depth}</div>
                    {result.actual && (
                      <div className={`font-bold ${getScoreColor(result.actual.depth, result.expected.depth)}`}>
                        {result.actual.depth}
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-center">
                    <div className="text-gray-400 text-xs">exp: {result.expected.application}</div>
                    {result.actual && (
                      <div className={`font-bold ${getScoreColor(result.actual.application, result.expected.application)}`}>
                        {result.actual.application}
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-center">
                    <div className="text-gray-400 text-xs">exp: {result.expected.progress}</div>
                    {result.actual && (
                      <div className={`font-bold ${getScoreColor(result.actual.progress, result.expected.progress)}`}>
                        {result.actual.progress}
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-center">
                    {result.actual && (
                      <div className={`font-bold ${result.actual.passed ? "text-green-600" : "text-red-600"}`}>
                        {result.actual.overall}
                        <span className="text-xs ml-1">{result.actual.passed ? "✓" : "✗"}</span>
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-center">
                    {result.status === "pending" && <span className="text-gray-400">—</span>}
                    {result.status === "running" && <span className="animate-pulse">...</span>}
                    {result.status === "complete" && <span className="text-green-600">✓</span>}
                    {result.status === "error" && (
                      <span className="text-red-600" title={result.error}>✗</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Legend */}
        <div className="mt-6 text-sm text-gray-600">
          <p><strong>Score colors:</strong></p>
          <ul className="flex gap-6 mt-2">
            <li><span className="text-green-600 font-bold">Green</span> = within 10 points</li>
            <li><span className="text-yellow-600 font-bold">Yellow</span> = within 20 points</li>
            <li><span className="text-red-600 font-bold">Red</span> = 20+ points difference</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
