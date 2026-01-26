"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAccount, useChainId, useBalance } from "wagmi";
import { formatEther } from "viem";
import WalletConnect from "@/components/WalletConnect";
import { useStake } from "@/lib/wagmi/hooks";
import { getContractConfig, SUPPORTED_CHAINS } from "@/lib/contracts";

export default function StakePage() {
  const router = useRouter();
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { data: balance } = useBalance({ address });

  const [learningGoal, setLearningGoal] = useState("");
  const [weeks, setWeeks] = useState(4);
  const [stakeAmount, setStakeAmount] = useState("0.001");

  const { stake, hash, isPending, isConfirming, isSuccess, error } = useStake(chainId);

  const contractConfig = getContractConfig(chainId);
  const isSupported = SUPPORTED_CHAINS.includes(chainId);

  const handleStake = async () => {
    if (!learningGoal.trim()) {
      alert("Please enter your learning goal");
      return;
    }
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
      alert("Please enter a valid stake amount");
      return;
    }

    try {
      await stake(weeks, learningGoal, stakeAmount);
    } catch (err) {
      console.error("Stake error:", err);
    }
  };

  // Redirect to path on success
  if (isSuccess && hash) {
    setTimeout(() => router.push("/path"), 2000);
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            StakeCommit
          </Link>
          <WalletConnect />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-5xl font-bold mb-2">StakeCommit</h1>
        <p className="text-xl text-gray-600 mb-12">Prove you learned. Not just finished.</p>

        {!isConnected ? (
          <div className="border-2 border-black p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Connect Wallet to Begin</h2>
            <p className="text-gray-600 mb-6">
              You'll need a wallet to stake and track your commitment.
            </p>
            <div className="flex justify-center">
              <WalletConnect />
            </div>
          </div>
        ) : !isSupported || !contractConfig?.address ? (
          <div className="border-2 border-black p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Switch Network</h2>
            <p className="text-gray-600">
              Please switch to Anvil Local or Base Sepolia to use StakeCommit.
            </p>
          </div>
        ) : isSuccess ? (
          <div className="border-2 border-black p-8 text-center">
            <div className="text-6xl mb-4">✓</div>
            <h2 className="text-3xl font-bold mb-4">Commitment Made!</h2>
            <p className="text-gray-600 mb-4">Your stake has been locked.</p>
            <a
              href={contractConfig.explorer ? `${contractConfig.explorer}/tx/${hash}` : "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              {hash?.slice(0, 20)}...
            </a>
            <p className="text-gray-500 mt-4">Redirecting to your learning path...</p>
          </div>
        ) : (
          <>
            <div className="border-2 border-black p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Your Learning Commitment</h2>

              {/* Learning Goal */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  What do you want to learn?
                </label>
                <input
                  type="text"
                  value={learningGoal}
                  onChange={(e) => setLearningGoal(e.target.value)}
                  placeholder="e.g., Knowledge Graphs + Cognitive Neuroscience"
                  className="w-full border-2 border-gray-300 p-3 text-lg focus:border-black focus:outline-none"
                />
              </div>

              {/* Duration */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Duration</label>
                <div className="flex gap-2">
                  {[1, 2, 4, 8].map((w) => (
                    <button
                      key={w}
                      onClick={() => setWeeks(w)}
                      className={`flex-1 py-3 border-2 font-bold transition-colors ${
                        weeks === w
                          ? "border-black bg-black text-white"
                          : "border-gray-300 hover:border-black"
                      }`}
                    >
                      {w} week{w > 1 ? "s" : ""}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stake Amount */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Your Stake</label>
                <div className="flex items-baseline gap-2">
                  <input
                    type="number"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    step="0.001"
                    min="0.0001"
                    className="w-32 border-2 border-gray-300 p-3 text-2xl font-bold focus:border-black focus:outline-none"
                  />
                  <span className="text-2xl font-bold">ETH</span>
                </div>
                <div className="flex gap-2 mt-2">
                  {["0.0001", "0.001", "0.005", "0.01"].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setStakeAmount(amount)}
                      className="px-3 py-1 text-sm border border-gray-300 hover:border-black transition-colors"
                    >
                      {amount}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Balance: {balance ? `${parseFloat(formatEther(balance.value)).toFixed(4)} ETH` : "..."}
                  {" • "}You get it back when you complete
                </p>
              </div>

              {/* The Deal */}
              <div className="bg-gray-100 p-4">
                <p className="text-sm font-bold mb-2">The Deal:</p>
                <ul className="text-sm space-y-1 text-gray-700">
                  <li>• Submit proof of learning each week</li>
                  <li>• AI evaluates for authenticity & depth</li>
                  <li>• Pass all {weeks} weeks → Get your stake back</li>
                  <li>• Skip or fake it → Forfeit your stake</li>
                </ul>
              </div>
            </div>

            {/* Error Display */}
            {error && (
              <div className="border-2 border-red-500 p-4 mb-6 text-red-600">
                {error.message || "Transaction failed"}
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleStake}
              disabled={isPending || isConfirming || !learningGoal.trim()}
              className="w-full bg-black text-white p-4 text-xl font-bold hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isPending
                ? "Confirm in Wallet..."
                : isConfirming
                ? "Confirming..."
                : `Commit & Stake ${stakeAmount} ETH`}
            </button>

            <p className="text-center text-sm text-gray-500 mt-4">
              No commitment, no progress. Let's make it real.
            </p>
          </>
        )}
      </main>
    </div>
  );
}
