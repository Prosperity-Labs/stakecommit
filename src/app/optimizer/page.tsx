"use client";

import { useState } from "react";
import Link from "next/link";

interface TrialResult {
  trial: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  description: string;
}

interface BaselineResult {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  totalExamples: number;
  correctPredictions: number;
  experimentName: string;
  details: Array<{
    id: string;
    predicted: string;
    actual: string;
    correct: boolean;
    overall: number;
    passed: boolean;
  }>;
}

interface OptimizationResult {
  baselineAccuracy: number;
  optimizedAccuracy: number;
  improvement: number;
  improvementPercentage: number;
  bestTrialNumber: number;
  trials: TrialResult[];
}

export default function OptimizerPage() {
  const [isRunningBaseline, setIsRunningBaseline] = useState(false);
  const [isRunningOptimization, setIsRunningOptimization] = useState(false);
  const [baselineResult, setBaselineResult] = useState<BaselineResult | null>(null);
  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [useQuickMode, setUseQuickMode] = useState(true);

  const addLog = (message: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const runBaseline = async () => {
    setIsRunningBaseline(true);
    setError(null);
    setLogs([]);
    addLog("Initializing baseline evaluation...");
    addLog(`Mode: ${useQuickMode ? "Quick (5 examples)" : "Full (20 examples)"}`);

    try {
      const response = await fetch("/api/test-dataset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experimentName: "baseline_evaluation",
          maxExamples: useQuickMode ? 5 : undefined,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to run baseline");
      }

      setBaselineResult(data.results);
      addLog(`COMPLETE: Accuracy ${(data.results.accuracy * 100).toFixed(1)}%`);
      addLog(`${data.results.correctPredictions}/${data.results.totalExamples} correct predictions`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      addLog(`ERROR: ${message}`);
    } finally {
      setIsRunningBaseline(false);
    }
  };

  const runOptimization = async () => {
    setIsRunningOptimization(true);
    setError(null);
    addLog("Starting optimization trials...");
    addLog("Testing 10 prompt variations...");

    try {
      const response = await fetch("/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          numTrials: 10,
          maxExamples: useQuickMode ? 5 : undefined,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to run optimization");
      }

      setOptimizationResult(data.results);
      addLog(`OPTIMIZATION COMPLETE`);
      addLog(`Baseline: ${(data.results.baselineAccuracy * 100).toFixed(1)}%`);
      addLog(`Best: ${(data.results.optimizedAccuracy * 100).toFixed(1)}% (Trial #${data.results.bestTrialNumber})`);
      addLog(`Improvement: +${(data.results.improvement * 100).toFixed(1)} pts`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      addLog(`ERROR: ${message}`);
    } finally {
      setIsRunningOptimization(false);
    }
  };

  const isRunning = isRunningBaseline || isRunningOptimization;

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="border-b-2 border-[var(--foreground)]">
        <div className="flex items-center justify-between p-4 md:p-6">
          <Link href="/" className="text-xl font-black tracking-tighter">
            STAKECOMMIT
          </Link>
          <div className="flex items-center gap-0">
            <Link
              href="/"
              className="border-l-2 border-[var(--foreground)] px-4 md:px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-colors"
            >
              Home
            </Link>
            <Link
              href="/submit"
              className="border-l-2 border-[var(--foreground)] px-4 md:px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-colors"
            >
              Submit
            </Link>
            <a
              href="https://www.comet.com/opik/stakecommit"
              target="_blank"
              rel="noopener noreferrer"
              className="border-l-2 border-[var(--foreground)] px-4 md:px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-colors"
            >
              Opik
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b-2 border-[var(--foreground)]">
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-12 border-b-2 md:border-b-0 md:border-r-2 border-[var(--foreground)]">
            <span className="brutal-badge brutal-badge-filled mb-4">Opik Showcase</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter mb-4">
              PROMPT<br />OPTIMIZER
            </h1>
            <p className="text-base md:text-lg max-w-md mb-6">
              Systematically improve AI evaluation accuracy by testing prompt variations on labeled examples.
            </p>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useQuickMode}
                  onChange={(e) => setUseQuickMode(e.target.checked)}
                  className="brutal-checkbox"
                  disabled={isRunning}
                />
                <span className="text-sm font-bold uppercase tracking-wider">Quick Mode</span>
              </label>
              <span className="text-xs text-[var(--muted-foreground)]">
                {useQuickMode ? "5 examples" : "20 examples"}
              </span>
            </div>
          </div>
          <div className="bg-[var(--foreground)] text-[var(--background)] p-8 md:p-12 flex flex-col justify-center">
            {optimizationResult ? (
              <div className="text-center">
                <div className="text-6xl md:text-8xl font-black tracking-tighter">
                  +{(optimizationResult.improvement * 100).toFixed(0)}%
                </div>
                <p className="text-xs uppercase tracking-widest mt-2 opacity-80">
                  Accuracy Improvement
                </p>
              </div>
            ) : baselineResult ? (
              <div className="text-center">
                <div className="text-6xl md:text-8xl font-black tracking-tighter">
                  {(baselineResult.accuracy * 100).toFixed(0)}%
                </div>
                <p className="text-xs uppercase tracking-widest mt-2 opacity-80">
                  Baseline Accuracy
                </p>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-6xl md:text-8xl font-black tracking-tighter">
                  ???
                </div>
                <p className="text-xs uppercase tracking-widest mt-2 opacity-80">
                  Run Baseline to Start
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="border-b-2 border-[var(--foreground)]">
        <div className="grid md:grid-cols-4">
          {/* Section Header */}
          <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-[var(--foreground)]">
            <span className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
              Process
            </span>
            <h2 className="text-2xl font-black tracking-tighter mt-2">Run Test</h2>
          </div>

          {/* Step 1: Baseline */}
          <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-[var(--foreground)]">
            <div className="flex items-start gap-4 mb-4">
              <span className="brutal-badge brutal-badge-filled">01</span>
              <div>
                <h3 className="font-bold uppercase tracking-wider text-sm">Baseline</h3>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">
                  Test current prompt accuracy
                </p>
              </div>
            </div>
            <button
              onClick={runBaseline}
              disabled={isRunning}
              className="brutal-btn w-full"
            >
              {isRunningBaseline ? (
                <span className="brutal-pulse">Running...</span>
              ) : (
                "Run Baseline"
              )}
            </button>
            {baselineResult && (
              <div className="mt-4 p-3 border-2 border-[var(--foreground)] bg-[var(--muted)]">
                <div className="text-2xl font-black">
                  {(baselineResult.accuracy * 100).toFixed(1)}%
                </div>
                <div className="text-xs text-[var(--muted-foreground)]">
                  {baselineResult.correctPredictions}/{baselineResult.totalExamples} correct
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Optimize */}
          <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-[var(--foreground)]">
            <div className="flex items-start gap-4 mb-4">
              <span className="brutal-badge brutal-badge-filled">02</span>
              <div>
                <h3 className="font-bold uppercase tracking-wider text-sm">Optimize</h3>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">
                  Test 10 prompt variations
                </p>
              </div>
            </div>
            <button
              onClick={runOptimization}
              disabled={isRunning || !baselineResult}
              className={`brutal-btn w-full ${!baselineResult ? "brutal-btn-outline" : ""}`}
            >
              {isRunningOptimization ? (
                <span className="brutal-pulse">Optimizing...</span>
              ) : (
                "Run Optimization"
              )}
            </button>
            {optimizationResult && (
              <div className="mt-4 p-3 border-2 border-[#166534] bg-[var(--success-bg)]">
                <div className="text-2xl font-black text-[#166534]">
                  {(optimizationResult.optimizedAccuracy * 100).toFixed(1)}%
                </div>
                <div className="text-xs text-[#166534]">
                  Trial #{optimizationResult.bestTrialNumber}
                </div>
              </div>
            )}
          </div>

          {/* Result Summary */}
          <div className="p-6 bg-[var(--muted)]">
            <div className="flex items-start gap-4 mb-4">
              <span className="brutal-badge">Result</span>
            </div>
            {optimizationResult ? (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider">Before</span>
                  <span className="font-bold">{(optimizationResult.baselineAccuracy * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider">After</span>
                  <span className="font-bold text-[#166534]">{(optimizationResult.optimizedAccuracy * 100).toFixed(1)}%</span>
                </div>
                <div className="border-t-2 border-[var(--foreground)] pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs uppercase tracking-wider font-bold">Gain</span>
                    <span className="font-black text-[#166534]">+{(optimizationResult.improvement * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-[var(--muted-foreground)]">
                Complete both steps to see improvement metrics.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Trials Table */}
      {optimizationResult && optimizationResult.trials.length > 0 && (
        <section className="border-b-2 border-[var(--foreground)]">
          <div className="grid md:grid-cols-4">
            <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-[var(--foreground)]">
              <span className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                Results
              </span>
              <h2 className="text-2xl font-black tracking-tighter mt-2">All Trials</h2>
              <p className="text-sm text-[var(--muted-foreground)] mt-2">
                {optimizationResult.trials.length} experiments logged to Opik
              </p>
            </div>
            <div className="md:col-span-3 overflow-x-auto">
              <table className="brutal-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Variation</th>
                    <th className="text-right">Accuracy</th>
                    <th className="text-right">Precision</th>
                    <th className="text-right">Recall</th>
                  </tr>
                </thead>
                <tbody>
                  {optimizationResult.trials.map((trial) => (
                    <tr
                      key={trial.trial}
                      className={trial.trial === optimizationResult.bestTrialNumber ? "bg-[var(--success-bg)]" : ""}
                    >
                      <td className="font-bold">
                        {trial.trial === 0 ? "Base" : trial.trial}
                        {trial.trial === optimizationResult.bestTrialNumber && (
                          <span className="ml-2 brutal-badge brutal-badge-success text-[10px]">Best</span>
                        )}
                      </td>
                      <td>{trial.description}</td>
                      <td className="text-right font-bold">{(trial.accuracy * 100).toFixed(1)}%</td>
                      <td className="text-right">{(trial.precision * 100).toFixed(1)}%</td>
                      <td className="text-right">{(trial.recall * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Baseline Details */}
      {baselineResult && baselineResult.details && (
        <section className="border-b-2 border-[var(--foreground)]">
          <div className="grid md:grid-cols-4">
            <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-[var(--foreground)]">
              <span className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                Detail
              </span>
              <h2 className="text-2xl font-black tracking-tighter mt-2">Predictions</h2>
              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="brutal-badge brutal-badge-success text-[10px]">Correct</span>
                  <span className="text-sm">{baselineResult.details.filter((d) => d.correct).length}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="brutal-badge brutal-badge-error text-[10px]">Wrong</span>
                  <span className="text-sm">{baselineResult.details.filter((d) => !d.correct).length}</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-3 overflow-x-auto">
              <table className="brutal-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Actual</th>
                    <th>Predicted</th>
                    <th className="text-center">Score</th>
                    <th className="text-center">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {baselineResult.details.map((detail) => (
                    <tr key={detail.id} className={!detail.correct ? "bg-[var(--error-bg)]" : ""}>
                      <td className="font-mono text-sm">{detail.id}</td>
                      <td>
                        <span
                          className={`brutal-badge text-[10px] ${
                            detail.actual === "authentic"
                              ? "brutal-badge-success"
                              : detail.actual === "gaming"
                              ? "brutal-badge-error"
                              : "brutal-badge-warning"
                          }`}
                        >
                          {detail.actual}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`brutal-badge text-[10px] ${
                            detail.predicted === "authentic" ? "brutal-badge-success" : "brutal-badge-error"
                          }`}
                        >
                          {detail.predicted}
                        </span>
                      </td>
                      <td className="text-center font-bold">{detail.overall}</td>
                      <td className="text-center">
                        {detail.correct ? (
                          <span className="text-[#166534] font-bold">&#10003;</span>
                        ) : (
                          <span className="text-[#991b1b] font-bold">&#10007;</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Logs Section */}
      {logs.length > 0 && (
        <section className="border-b-2 border-[var(--foreground)]">
          <div className="grid md:grid-cols-4">
            <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-[var(--foreground)]">
              <span className="text-xs uppercase tracking-widest text-[var(--muted-foreground)]">
                Output
              </span>
              <h2 className="text-2xl font-black tracking-tighter mt-2">Logs</h2>
            </div>
            <div className="md:col-span-3 p-0">
              <div className="brutal-terminal h-48">
                {logs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
                {isRunning && <span className="brutal-pulse">|</span>}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Error Section */}
      {error && (
        <section className="border-b-2 border-[#991b1b] bg-[var(--error-bg)]">
          <div className="p-6">
            <h2 className="text-xl font-black text-[#991b1b] mb-2">Error</h2>
            <p className="text-[#991b1b]">{error}</p>
          </div>
        </section>
      )}

      {/* Footer CTA */}
      <section className="bg-[var(--foreground)] text-[var(--background)]">
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-12 border-b-2 md:border-b-0 md:border-r-2 border-[var(--background)]">
            <h2 className="text-3xl font-black tracking-tighter mb-4">
              THE STORY
            </h2>
            <blockquote className="text-sm opacity-80 italic">
              &ldquo;We built an AI judge, but how do we know it&apos;s accurate?
              We tested it on labeled examples. Then we used Opik to test prompt variations.
              The system improves itself automatically.&rdquo;
            </blockquote>
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <p className="text-sm uppercase tracking-widest opacity-60 mb-4">
              View Full Dashboard
            </p>
            <a
              href="https://www.comet.com/opik/stakecommit"
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn bg-[var(--background)] text-[var(--foreground)] border-[var(--background)]"
            >
              Open Opik Dashboard &rarr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
