"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAccount, useChainId } from "wagmi";
import WalletConnect from "@/components/WalletConnect";
import { useCommitment, formatCommitment } from "@/lib/wagmi/hooks";
import { getContractConfig } from "@/lib/contracts";

// Sample week data - in production this would come from contract/backend
const WEEKS_DATA = [
  {
    week: 1,
    title: "How Knowledge Actually Works",
    deliverable: "Write 500+ words comparing how the brain encodes memories vs how graph databases store information. What can each system learn from the other?",
    success: "Can explain episodic vs semantic memory and map them to graph structures",
    checks: ["Authenticity", "Depth"],
  },
  {
    week: 2,
    title: "Build Your Personal Knowledge Graph",
    deliverable: "Create a knowledge graph with 20+ nodes representing concepts you've learned. Show relationships between ideas.",
    success: "Working graph with meaningful connections, not just a list",
    checks: ["Application", "Depth"],
  },
  {
    week: 3,
    title: "Memory Systems & Graph Traversal",
    deliverable: "Implement a spaced repetition algorithm that uses graph traversal to find related concepts for review.",
    success: "Code that demonstrates understanding of both memory science and graph algorithms",
    checks: ["Application", "Progress"],
  },
  {
    week: 4,
    title: "Ship a Learning Tool",
    deliverable: "Deploy a working tool that combines cognitive science and knowledge graphs. Document what you learned.",
    success: "Live tool + reflection on the journey",
    checks: ["Authenticity", "Application", "Progress"],
  },
];

export default function PathPage() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { data: commitmentData } = useCommitment(address, chainId);
  const contractConfig = getContractConfig(chainId);

  const commitment = formatCommitment(commitmentData);
  const completedWeeks = commitment?.completedWeeks || 0;
  const totalWeeks = commitment?.totalWeeks || 4;

  // Calculate due dates (1 week apart from start)
  const getDueDate = (weekNum: number) => {
    if (!commitment?.startTime) return "TBD";
    const dueDate = new Date(commitment.startTime);
    dueDate.setDate(dueDate.getDate() + weekNum * 7);
    return dueDate.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-white text-black">
        <header className="border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold">StakeCommit</Link>
            <WalletConnect />
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Connect Wallet</h1>
          <p className="text-gray-600 mb-8">Connect your wallet to view your learning path.</p>
          <WalletConnect />
        </main>
      </div>
    );
  }

  if (!commitment || commitment.stakeAmount === "0") {
    return (
      <div className="min-h-screen bg-white text-black">
        <header className="border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold">StakeCommit</Link>
            <WalletConnect />
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">No Active Commitment</h1>
          <p className="text-gray-600 mb-8">You haven't made a learning commitment yet.</p>
          <Link
            href="/stake"
            className="inline-block bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors"
          >
            Make a Commitment
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">StakeCommit</Link>
          <WalletConnect />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Title Section */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">Your Learning Journey</h1>
            <p className="text-gray-600">{commitment.learningGoal}</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Staked</div>
            <div className="text-2xl font-bold">{commitment.stakeAmount} ETH</div>
          </div>
        </div>

        {/* Progress Summary */}
        <div className="bg-gray-100 p-4 mb-8 flex justify-between items-center">
          <div>
            <span className="font-bold">{completedWeeks}/{totalWeeks}</span> weeks complete
          </div>
          {commitment.released && (
            <span className="px-3 py-1 bg-green-600 text-white text-sm font-bold">
              COMPLETED - STAKE RELEASED
            </span>
          )}
          {commitment.forfeited && (
            <span className="px-3 py-1 bg-red-600 text-white text-sm font-bold">
              FORFEITED
            </span>
          )}
        </div>

        {/* Week Cards */}
        <div className="space-y-4">
          {WEEKS_DATA.slice(0, totalWeeks).map((weekData, index) => {
            const weekNum = index + 1;
            const isCompleted = weekNum <= completedWeeks;
            const isCurrent = weekNum === completedWeeks + 1;
            const isLocked = weekNum > completedWeeks + 1;

            return (
              <div
                key={weekNum}
                className={`border-2 p-6 transition-all ${
                  isCompleted
                    ? "border-green-600 bg-green-50"
                    : isCurrent
                    ? "border-black"
                    : "border-gray-300 opacity-50"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className={`text-sm font-bold ${isLocked ? "text-gray-400" : "text-gray-500"}`}>
                      {isCompleted ? "WEEK " + weekNum + " ✓" : isLocked ? `WEEK ${weekNum} • LOCKED` : `WEEK ${weekNum}`}
                    </div>
                    <h3 className={`text-2xl font-bold ${isLocked ? "text-gray-500" : ""}`}>
                      {weekData.title}
                    </h3>
                  </div>
                  {!isLocked && !isCompleted && (
                    <div className="px-3 py-1 bg-black text-white text-sm font-bold">
                      DUE {getDueDate(weekNum)}
                    </div>
                  )}
                  {isCompleted && (
                    <div className="px-3 py-1 bg-green-600 text-white text-sm font-bold">
                      PASSED
                    </div>
                  )}
                </div>

                {!isLocked && (
                  <>
                    <div className="mb-4">
                      <div className="text-sm font-medium text-gray-600 mb-2">DELIVERABLE:</div>
                      <p className="text-gray-800">{weekData.deliverable}</p>
                    </div>

                    <div className="mb-4">
                      <div className="text-sm font-medium text-gray-600 mb-2">SUCCESS LOOKS LIKE:</div>
                      <p className="text-sm text-gray-700 italic">{weekData.success}</p>
                    </div>

                    <div className="mb-4">
                      <div className="text-sm font-medium text-gray-600 mb-2">AI WILL CHECK:</div>
                      <div className="flex gap-2">
                        {weekData.checks.map((check) => (
                          <span key={check} className="px-3 py-1 bg-gray-200 text-sm">
                            {check}
                          </span>
                        ))}
                      </div>
                    </div>

                    {isCurrent && !commitment.released && !commitment.forfeited && (
                      <Link
                        href={`/submit?week=${weekNum}`}
                        className="block w-full border-2 border-black p-3 font-bold text-center hover:bg-black hover:text-white transition-colors"
                      >
                        Submit Week {weekNum} Proof →
                      </Link>
                    )}
                  </>
                )}

                {isLocked && (
                  <p className="text-gray-500 text-sm">Complete Week {weekNum - 1} to unlock</p>
                )}
              </div>
            );
          })}
        </div>

        {/* Success State */}
        {commitment.released && (
          <div className="mt-8 border-2 border-green-600 bg-green-50 p-8 text-center">
            <div className="text-6xl mb-4">🎓</div>
            <h2 className="text-3xl font-bold mb-2">Journey Complete!</h2>
            <p className="text-gray-600 mb-4">
              You proved you learned. Your {commitment.stakeAmount} ETH has been released.
            </p>
            <Link
              href="/stake"
              className="inline-block bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition-colors"
            >
              Start New Journey
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
