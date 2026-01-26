"use client";

import { useState } from "react";
import Link from "next/link";
import { useAccount, useChainId } from "wagmi";
import WalletConnect from "@/components/WalletConnect";
import {
  useCommitment,
  useProgress,
  useCanRelease,
  useSubmitProof,
  useRelease,
  formatCommitment,
} from "@/lib/wagmi/hooks";
import { getContractConfig, SUPPORTED_CHAINS } from "@/lib/contracts";

export default function DashboardPage() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();

  const { data: commitmentData, refetch: refetchCommitment } = useCommitment(address, chainId);
  const { data: progressData, refetch: refetchProgress } = useProgress(address, chainId);
  const { data: canReleaseData, refetch: refetchCanRelease } = useCanRelease(address, chainId);

  const [proofText, setProofText] = useState("");
  const [selectedWeek, setSelectedWeek] = useState(1);

  const { submitProof, isPending: isSubmitting, isSuccess: submitSuccess, hash: submitHash, error: submitError } = useSubmitProof(chainId);
  const { release, isPending: isReleasing, isSuccess: releaseSuccess, hash: releaseHash, error: releaseError } = useRelease(chainId);

  const contractConfig = getContractConfig(chainId);
  const isSupported = SUPPORTED_CHAINS.includes(chainId);

  const commitment = formatCommitment(commitmentData);
  const progress = progressData as { completedWeeks: bigint; failedWeeks: bigint; totalWeeks: bigint } | undefined;
  const canRelease = canReleaseData as boolean | undefined;

  const handleSubmitProof = async () => {
    if (!proofText.trim()) {
      alert("Please enter your learning proof");
      return;
    }

    try {
      // For now, use proof text as URI (in production, this would be IPFS hash)
      const proofURI = `data:text/plain,${encodeURIComponent(proofText)}`;
      await submitProof(selectedWeek, proofURI);
    } catch (err) {
      console.error("Submit proof error:", err);
    }
  };

  const handleRelease = async () => {
    try {
      await release();
    } catch (err) {
      console.error("Release error:", err);
    }
  };

  const refetchAll = () => {
    refetchCommitment();
    refetchProgress();
    refetchCanRelease();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            <span className="text-xl font-bold">StakeCommit</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/stake" className="text-gray-400 hover:text-white transition-colors">
              New Commitment
            </Link>
            <WalletConnect />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Your Dashboard</h1>
          <button
            onClick={refetchAll}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors"
          >
            Refresh
          </button>
        </div>

        {!isConnected ? (
          <div className="bg-gray-800/50 rounded-xl p-8 text-center border border-gray-700">
            <div className="text-5xl mb-4">🔗</div>
            <h2 className="text-xl font-semibold mb-2">Connect Your Wallet</h2>
            <p className="text-gray-400 mb-6">
              Connect your wallet to view your commitment.
            </p>
            <div className="flex justify-center">
              <WalletConnect />
            </div>
          </div>
        ) : !isSupported || !contractConfig?.address ? (
          <div className="bg-yellow-900/30 rounded-xl p-8 text-center border border-yellow-700">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="text-xl font-semibold mb-2">
              {!isSupported ? "Unsupported Network" : "Contract Not Deployed"}
            </h2>
            <p className="text-gray-300">
              Please switch to Base Sepolia to use StakeCommit.
            </p>
          </div>
        ) : !commitment || commitment.stakeAmount === "0" ? (
          <div className="bg-gray-800/50 rounded-xl p-8 text-center border border-gray-700">
            <div className="text-5xl mb-4">📝</div>
            <h2 className="text-xl font-semibold mb-2">No Active Commitment</h2>
            <p className="text-gray-400 mb-6">
              You haven't made a learning commitment yet.
            </p>
            <Link
              href="/stake"
              className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
            >
              Make a Commitment
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Commitment Overview */}
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h2 className="text-xl font-semibold mb-4">Your Commitment</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <span className="text-gray-400 text-sm">Learning Goal</span>
                    <p className="font-medium">{commitment.learningGoal}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Stake Amount</span>
                    <p className="font-mono text-lg">{commitment.stakeAmount} ETH</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Started</span>
                    <p>{commitment.startTime.toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-gray-400 text-sm">Progress</span>
                    <p className="text-lg">
                      <span className="text-green-400">{commitment.completedWeeks}</span>
                      {" / "}
                      <span>{commitment.totalWeeks}</span>
                      {" weeks completed"}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Failed Weeks</span>
                    <p className={commitment.failedWeeks > 0 ? "text-red-400" : ""}>
                      {commitment.failedWeeks}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Status</span>
                    <p>
                      {commitment.released ? (
                        <span className="text-green-400">Released</span>
                      ) : commitment.forfeited ? (
                        <span className="text-red-400">Forfeited</span>
                      ) : (
                        <span className="text-blue-400">Active</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold mb-4">Weekly Progress</h3>
              <div className="flex gap-2">
                {Array.from({ length: commitment.totalWeeks }).map((_, i) => {
                  const weekNum = i + 1;
                  const isCompleted = weekNum <= commitment.completedWeeks;
                  const isFailed = weekNum <= commitment.failedWeeks;
                  const isCurrent = weekNum === commitment.completedWeeks + 1;

                  return (
                    <div
                      key={weekNum}
                      className={`flex-1 h-12 rounded-lg flex items-center justify-center font-medium transition-all ${
                        isCompleted
                          ? "bg-green-600 text-white"
                          : isFailed
                          ? "bg-red-600 text-white"
                          : isCurrent
                          ? "bg-blue-600 text-white ring-2 ring-blue-400"
                          : "bg-gray-700 text-gray-400"
                      }`}
                    >
                      Week {weekNum}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submit Proof Section */}
            {!commitment.released && !commitment.forfeited && (
              <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-6 border border-blue-800/50">
                <h3 className="text-lg font-semibold mb-4">Submit Weekly Proof</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Week Number
                    </label>
                    <select
                      value={selectedWeek}
                      onChange={(e) => setSelectedWeek(Number(e.target.value))}
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white"
                    >
                      {Array.from({ length: commitment.totalWeeks }).map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          Week {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      What did you learn this week?
                    </label>
                    <textarea
                      value={proofText}
                      onChange={(e) => setProofText(e.target.value)}
                      placeholder="Describe what you learned, what you built, any challenges you faced, and how you grew..."
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      rows={6}
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      This will be evaluated by Claude AI across 4 dimensions: Authenticity, Depth, Application, Progress
                    </p>
                  </div>

                  {submitError && (
                    <div className="bg-red-900/30 rounded-lg p-4 border border-red-700">
                      <p className="text-red-400 text-sm">{submitError.message}</p>
                    </div>
                  )}

                  {submitSuccess && submitHash && (
                    <div className="bg-green-900/30 rounded-lg p-4 border border-green-700">
                      <p className="text-green-400 font-semibold mb-2">Proof Submitted!</p>
                      <a
                        href={`${contractConfig?.explorer}/tx/${submitHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 text-sm"
                      >
                        View transaction
                      </a>
                    </div>
                  )}

                  <button
                    onClick={handleSubmitProof}
                    disabled={isSubmitting || !proofText.trim()}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Proof"}
                  </button>
                </div>
              </div>
            )}

            {/* Release Section */}
            {canRelease && !commitment.released && !commitment.forfeited && (
              <div className="bg-green-900/30 rounded-xl p-6 border border-green-700">
                <h3 className="text-lg font-semibold mb-4 text-green-400">
                  Congratulations! You can release your stake!
                </h3>
                <p className="text-gray-300 mb-4">
                  You've completed all {commitment.totalWeeks} weeks. Claim your {commitment.stakeAmount} ETH back.
                </p>

                {releaseError && (
                  <div className="bg-red-900/30 rounded-lg p-4 border border-red-700 mb-4">
                    <p className="text-red-400 text-sm">{releaseError.message}</p>
                  </div>
                )}

                {releaseSuccess && releaseHash && (
                  <div className="bg-green-900/50 rounded-lg p-4 border border-green-600 mb-4">
                    <p className="text-green-400 font-semibold mb-2">Stake Released!</p>
                    <a
                      href={`${contractConfig?.explorer}/tx/${releaseHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 text-sm"
                    >
                      View transaction
                    </a>
                  </div>
                )}

                <button
                  onClick={handleRelease}
                  disabled={isReleasing}
                  className="w-full py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 rounded-lg font-medium transition-colors disabled:cursor-not-allowed"
                >
                  {isReleasing ? "Releasing..." : `Release ${commitment.stakeAmount} ETH`}
                </button>
              </div>
            )}

            {/* Forfeited Notice */}
            {commitment.forfeited && (
              <div className="bg-red-900/30 rounded-xl p-6 border border-red-700 text-center">
                <div className="text-4xl mb-4">😔</div>
                <h3 className="text-lg font-semibold mb-2 text-red-400">
                  Commitment Forfeited
                </h3>
                <p className="text-gray-300">
                  Your stake of {commitment.stakeAmount} ETH was forfeited due to missed evaluations.
                </p>
              </div>
            )}

            {/* Released Notice */}
            {commitment.released && (
              <div className="bg-green-900/30 rounded-xl p-6 border border-green-700 text-center">
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="text-lg font-semibold mb-2 text-green-400">
                  Commitment Complete!
                </h3>
                <p className="text-gray-300">
                  You successfully completed your learning goal and received your stake back.
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
