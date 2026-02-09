"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAccount, useChainId } from "wagmi";
import WalletConnect from "@/components/WalletConnect";
import { useCommitment, useSubmitProof, formatCommitment } from "@/lib/wagmi/hooks";
import { getContractConfig } from "@/lib/contracts";

function SubmitContent() {
  const searchParams = useSearchParams();
  const weekParam = searchParams.get("week");
  const goalParam = searchParams.get("goal");
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { data: commitmentData } = useCommitment(address, chainId);
  const contractConfig = getContractConfig(chainId);

  const commitment = formatCommitment(commitmentData);

  const [proofText, setProofText] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const [learningGoal, setLearningGoal] = useState(goalParam || "");
  const [weekNumber, setWeekNumber] = useState(weekParam ? parseInt(weekParam) : 1);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const { submitProof, isPending, isSuccess, hash } = useSubmitProof(chainId);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!proofText.trim()) {
      setError("Please enter your learning proof");
      return;
    }

    setError(null);
    setIsEvaluating(true);

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          learningGoal: commitment?.learningGoal || learningGoal || "General learning",
          weekNumber: weekNumber,
          totalWeeks: commitment?.totalWeeks || 4,
          proofText: proofText + (projectLink ? `\n\nProject: ${projectLink}` : ""),
          previousProofs: [],
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Evaluation failed");
      }

      setEvaluationResult(data);

      // If passed and connected with commitment, submit to contract
      if (data.passed && isConnected && commitment && commitment.stakeAmount !== "0") {
        const proofURI = `data:text/plain,${encodeURIComponent(proofText)}`;
        await submitProof(weekNumber, proofURI);
      }
    } catch (err) {
      console.error("Evaluation error:", err);
      setError(err instanceof Error ? err.message : "Failed to evaluate. Please try again.");
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b-2 border-black">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter">STAKECOMMIT</Link>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-sm font-bold uppercase tracking-wide hover:underline"
            >
              Dashboard
            </Link>
            <WalletConnect />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <Link href={commitment ? "/dashboard" : "/"} className="text-gray-600 hover:text-black mb-6 inline-block">
          ← {commitment ? "Back to Dashboard" : "Home"}
        </Link>

        <h1 className="text-3xl font-bold mb-2">
          {commitment ? `Submit Week ${weekNumber} Proof` : "Evaluation Demo"}
        </h1>
        <p className="text-gray-600 mb-8">
          {commitment ? `Goal: ${commitment.learningGoal}` : "Test how Claude AI evaluates learning proofs"}
        </p>

        {evaluationResult ? (
          <div className="space-y-6">
            {/* Evaluation Result */}
            <div className="border-2 border-black p-8">
              <div className="text-center mb-8 pb-8 border-b-2 border-gray-200">
                <div className="text-6xl mb-4">{evaluationResult.passed ? "✓" : "✗"}</div>
                <h2 className="text-4xl font-bold mb-2">
                  {evaluationResult.passed ? `Week ${weekNumber} Complete` : "Not Quite"}
                </h2>
                <p className="text-gray-600">AI Evaluation Results</p>
              </div>

              <div className="text-center mb-8 pb-8 border-b-2 border-gray-200">
                <div className="text-sm font-bold text-gray-500 mb-2">OVERALL SCORE</div>
                <div className="text-6xl font-bold">{evaluationResult.overallScore}/100</div>
                <div className={`font-bold mt-2 ${evaluationResult.passed ? "text-green-600" : "text-red-600"}`}>
                  {evaluationResult.passed ? "PASSED ✓" : "NEEDS IMPROVEMENT"}
                </div>
              </div>

              {/* Dimension Scores */}
              <div className="space-y-6">
                {evaluationResult.dimensions?.map((dim: any) => (
                  <div key={dim.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-bold">{dim.name}</span>
                      <span className="font-bold">{dim.score}/100</span>
                    </div>
                    <div className="w-full bg-gray-200 h-3">
                      <div
                        className="bg-black h-3 transition-all"
                        style={{ width: `${dim.score}%` }}
                      />
                    </div>
                    <p className="text-sm text-gray-600 mt-2">{dim.feedback}</p>
                  </div>
                ))}
              </div>

              {evaluationResult.overallFeedback && (
                <div className="mt-8 pt-8 border-t-2 border-gray-200">
                  <p className="text-gray-700">{evaluationResult.overallFeedback}</p>
                </div>
              )}
            </div>

            {/* Transaction Status */}
            {isSuccess && hash && (
              <div className="bg-green-50 border-2 border-green-600 p-4">
                <p className="font-bold text-green-600 mb-2">Proof recorded on-chain!</p>
                <a
                  href={contractConfig?.explorer ? `${contractConfig.explorer}/tx/${hash}` : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm"
                >
                  View transaction
                </a>
              </div>
            )}

            {/* Opik Trace */}
            {evaluationResult.traceUrl && (
              <div className="bg-gray-100 p-4">
                <p className="text-sm">
                  <strong>Opik Trace:</strong>{" "}
                  <a href={evaluationResult.traceUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    View in dashboard
                  </a>
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-4">
              {evaluationResult.passed ? (
                <Link
                  href="/dashboard"
                  className="flex-1 bg-black text-white p-4 text-center font-bold hover:bg-gray-800 transition-colors"
                >
                  Back to Dashboard →
                </Link>
              ) : (
                <button
                  onClick={() => setEvaluationResult(null)}
                  className="flex-1 border-2 border-black p-4 font-bold hover:bg-black hover:text-white transition-colors"
                >
                  Try Again
                </button>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Week Selection (if no commitment) */}
            {!commitment && (
              <div className="border-2 border-gray-300 p-6 mb-6">
                <label className="block text-sm font-medium mb-2">Week Number</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4].map((week) => (
                    <button
                      key={week}
                      type="button"
                      onClick={() => setWeekNumber(week)}
                      className={`flex-1 py-3 border-2 font-bold transition-colors ${
                        weekNumber === week
                          ? "border-black bg-black text-white"
                          : "border-gray-300 hover:border-black"
                      }`}
                    >
                      Week {week}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Learning Goal (if no commitment) */}
            {!commitment && (
              <div className="border-2 border-gray-300 p-6 mb-6">
                <label className="block text-sm font-medium mb-2">
                  Learning Goal <span className="text-gray-400">(optional)</span>
                </label>
                <input
                  type="text"
                  value={learningGoal}
                  onChange={(e) => setLearningGoal(e.target.value)}
                  placeholder="e.g., Master knowledge graphs and cognitive neuroscience"
                  className="w-full border-2 border-gray-300 p-3 focus:border-black focus:outline-none"
                />
              </div>
            )}

            <div className="border-2 border-black p-6 mb-8">
              <h3 className="font-bold mb-4">DELIVERABLE:</h3>
              <p className="text-gray-700 mb-6">
                Share what you learned this week. Be specific about concepts, insights, and any projects you built.
              </p>

              <textarea
                value={proofText}
                onChange={(e) => setProofText(e.target.value)}
                className="w-full border-2 border-gray-300 p-4 h-64 font-mono text-sm focus:border-black focus:outline-none"
                placeholder={`Write your response here...

Example:
After reading 'Make It Stick' and exploring Neo4j, I discovered that brain memory and graph databases solve similar problems in fundamentally different ways...

[Your authentic learning explanation here]`}
              />

              <div className="mt-4">
                <label className="block text-sm font-medium mb-2">
                  Optional: Link to code/project
                </label>
                <input
                  type="text"
                  value={projectLink}
                  onChange={(e) => setProjectLink(e.target.value)}
                  placeholder="https://github.com/yourusername/project"
                  className="w-full border-2 border-gray-300 p-3 focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="bg-gray-100 p-4 mb-6">
              <p className="text-sm font-bold mb-2">AI Evaluation Criteria:</p>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• <strong>Authenticity:</strong> Is this in your own words? Or AI-generated/copied?</li>
                <li>• <strong>Depth:</strong> Do you show real understanding? Or surface-level recap?</li>
                <li>• <strong>Application:</strong> Did you build something? Or just read?</li>
                <li>• <strong>Progress:</strong> Are you advancing from previous weeks?</li>
              </ul>
            </div>

            {error && (
              <div className="border-2 border-red-500 p-4 mb-6 text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isEvaluating || isPending || !proofText.trim()}
              className="w-full bg-black text-white p-4 text-xl font-bold hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isEvaluating
                ? "Evaluating with AI..."
                : isPending
                ? "Recording on-chain..."
                : "Submit for AI Evaluation"}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}

export default function SubmitPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>}>
      <SubmitContent />
    </Suspense>
  );
}
