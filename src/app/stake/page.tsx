"use client";

import { useState, useEffect } from "react";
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
  const [supporterEmail, setSupporterEmail] = useState("");
  const [supporters, setSupporters] = useState<string[]>([]);
  const [localError, setLocalError] = useState<string | null>(null);

  const {
    stake,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
    reset,
  } = useStake(chainId);

  const contractConfig = getContractConfig(chainId);
  const isSupported = SUPPORTED_CHAINS.includes(chainId);
  const hasContract = !!contractConfig?.address;

  // Clear local error when user makes changes
  useEffect(() => {
    setLocalError(null);
  }, [learningGoal, stakeAmount, weeks]);

  const handleAddSupporter = () => {
    if (supporterEmail.trim() && !supporters.includes(supporterEmail.trim())) {
      setSupporters([...supporters, supporterEmail.trim()]);
      setSupporterEmail("");
    }
  };

  const handleRemoveSupporter = (email: string) => {
    setSupporters(supporters.filter((s) => s !== email));
  };

  const handleStake = async () => {
    setLocalError(null);

    // Validation
    if (!learningGoal.trim()) {
      setLocalError("Please enter your learning goal");
      return;
    }
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
      setLocalError("Please enter a valid stake amount");
      return;
    }
    if (parseFloat(stakeAmount) < 0.00001) {
      setLocalError("Minimum stake is 0.00001 ETH");
      return;
    }
    if (balance && parseFloat(stakeAmount) > parseFloat(formatEther(balance.value))) {
      setLocalError("Insufficient balance");
      return;
    }

    try {
      console.log("Initiating stake transaction...", {
        weeks,
        learningGoal,
        stakeAmount,
        contractAddress: contractConfig?.address,
      });
      await stake(weeks, learningGoal, stakeAmount);
    } catch (err: any) {
      console.error("Stake error:", err);
      setLocalError(err?.message || "Transaction failed. Please try again.");
    }
  };

  // Debug: Log transaction state changes
  useEffect(() => {
    console.log("Transaction state:", { hash, isPending, isConfirming, isSuccess, error });
  }, [hash, isPending, isConfirming, isSuccess, error]);

  // Redirect to dashboard on success
  useEffect(() => {
    if (isSuccess && hash) {
      console.log("SUCCESS! Redirecting to dashboard...");
      const timer = setTimeout(() => router.push("/dashboard"), 2500);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, hash, router]);

  const displayError = localError || (error?.message ? error.message.split('\n')[0] : null);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-black tracking-tighter">
            STAKECOMMIT
          </Link>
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

      <main className="max-w-2xl mx-auto px-4 py-12">
        <h1 className="text-5xl font-black uppercase tracking-tight mb-2">
          New Commitment
        </h1>
        <p className="text-lg text-[var(--muted-foreground)] mb-8">
          Stake crypto on your learning. Pass 75% of weeks to get it back + bonus.
        </p>

        {!isConnected ? (
          <div className="brutal-card p-12 text-center">
            <div className="text-6xl mb-6">🔗</div>
            <h2 className="text-2xl font-black uppercase mb-4">
              Connect Your Wallet
            </h2>
            <p className="text-[var(--muted-foreground)] mb-8">
              You'll need a wallet to stake and track your commitment.
            </p>
            <div className="flex justify-center">
              <WalletConnect />
            </div>
          </div>
        ) : !isSupported ? (
          <div className="brutal-card p-12 text-center bg-[var(--warning-bg)]">
            <div className="text-6xl mb-6">⚠️</div>
            <h2 className="text-2xl font-black uppercase mb-4">
              Unsupported Network
            </h2>
            <p className="mb-4">Please switch to Base Sepolia or Anvil Local.</p>
            <p className="text-sm text-[var(--muted-foreground)]">
              Current chain ID: {chainId}
            </p>
          </div>
        ) : !hasContract ? (
          <div className="brutal-card p-12 text-center bg-[var(--warning-bg)]">
            <div className="text-6xl mb-6">📝</div>
            <h2 className="text-2xl font-black uppercase mb-4">
              Contract Not Deployed
            </h2>
            <p className="mb-4">
              The StakeCommit contract is not deployed on this network yet.
            </p>
            <p className="text-sm text-[var(--muted-foreground)]">
              Try switching to Base Sepolia where the contract is deployed.
            </p>
          </div>
        ) : isSuccess ? (
          <div className="brutal-card p-12 text-center bg-[var(--success-bg)]">
            <div className="text-6xl mb-6">✓</div>
            <h2 className="text-3xl font-black uppercase mb-4">
              Commitment Made!
            </h2>
            <p className="mb-4">Your stake has been locked. Time to learn!</p>
            {hash && (
              <a
                href={`${contractConfig?.explorer}/tx/${hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline hover:no-underline block mb-4"
              >
                View transaction →
              </a>
            )}
            <p className="text-sm opacity-70">Redirecting to your dashboard...</p>
          </div>
        ) : (
          <>
            {/* Main Form */}
            <div className="brutal-card p-8 mb-8">
              <h2 className="text-xl font-black uppercase tracking-tight mb-6">
                Your Learning Commitment
              </h2>

              {/* Learning Goal */}
              <div className="mb-6">
                <label className="block text-sm font-bold uppercase tracking-wide mb-2">
                  What do you want to learn?
                </label>
                <input
                  type="text"
                  value={learningGoal}
                  onChange={(e) => setLearningGoal(e.target.value)}
                  placeholder="e.g., Knowledge Graphs + Cognitive Neuroscience"
                  className="brutal-input text-lg"
                />
              </div>

              {/* Duration */}
              <div className="mb-6">
                <label className="block text-sm font-bold uppercase tracking-wide mb-2">
                  Duration
                </label>
                <div className="flex gap-2">
                  {[1, 2, 4, 8].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWeeks(w)}
                      className={`flex-1 py-4 border-2 border-black font-bold transition-all ${
                        weeks === w
                          ? "bg-black text-white"
                          : "bg-white hover:bg-[var(--muted)]"
                      }`}
                    >
                      {w} week{w > 1 ? "s" : ""}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stake Amount */}
              <div className="mb-6">
                <label className="block text-sm font-bold uppercase tracking-wide mb-2">
                  Your Stake
                </label>
                <div className="flex items-baseline gap-3">
                  <input
                    type="number"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    step="0.001"
                    min="0.0001"
                    className="brutal-input w-40 text-2xl font-bold"
                  />
                  <span className="text-2xl font-black">ETH</span>
                </div>
                <div className="flex gap-2 mt-3">
                  {["0.00001", "0.0001", "0.001", "0.01", "0.05"].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setStakeAmount(amount)}
                      className={`px-3 py-2 text-sm border-2 border-black font-mono transition-all ${
                        stakeAmount === amount
                          ? "bg-black text-white"
                          : "hover:bg-[var(--muted)]"
                      }`}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-[var(--muted-foreground)] mt-3 font-mono">
                  Balance:{" "}
                  {balance
                    ? `${parseFloat(formatEther(balance.value)).toFixed(4)} ETH`
                    : "Loading..."}
                </p>
              </div>

              {/* The Deal */}
              <div className="bg-[var(--muted)] border-2 border-black p-4">
                <p className="text-sm font-bold uppercase tracking-wide mb-2">
                  The Deal:
                </p>
                <ul className="text-sm space-y-1">
                  <li>Submit proof of learning each week</li>
                  <li>AI evaluates for authenticity & depth</li>
                  <li>Pass 75%+ weeks - Get stake back + bonus</li>
                  <li>Fail - Your stake helps others succeed</li>
                </ul>
              </div>
            </div>

            {/* Supporters Section */}
            <div className="brutal-card p-8 mb-8">
              <h2 className="text-xl font-black uppercase tracking-tight mb-2">
                Add Supporters (Optional)
              </h2>
              <p className="text-sm text-[var(--muted-foreground)] mb-6">
                Invite friends to cheer you on. They'll see your progress and can
                send encouragement.
              </p>

              <div className="flex gap-2 mb-4">
                <input
                  type="email"
                  value={supporterEmail}
                  onChange={(e) => setSupporterEmail(e.target.value)}
                  placeholder="friend@example.com"
                  className="brutal-input flex-1"
                  onKeyDown={(e) => e.key === "Enter" && handleAddSupporter()}
                />
                <button
                  type="button"
                  onClick={handleAddSupporter}
                  className="brutal-btn-outline brutal-btn"
                >
                  Add
                </button>
              </div>

              {supporters.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {supporters.map((email) => (
                    <div
                      key={email}
                      className="brutal-badge flex items-center gap-2"
                    >
                      {email}
                      <button
                        type="button"
                        onClick={() => handleRemoveSupporter(email)}
                        className="text-red-600 hover:text-red-800 font-bold"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Community Pool Info */}
            <div className="brutal-card-inverted p-6 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-wide opacity-70">
                    Community Pool (January)
                  </p>
                  <p className="text-2xl font-black">0.35 ETH Available</p>
                </div>
                <div className="text-right">
                  <p className="text-sm uppercase tracking-wide opacity-70">
                    If you complete
                  </p>
                  <p className="text-lg font-bold">
                    {stakeAmount} + ~0.029 ETH bonus
                  </p>
                </div>
              </div>
            </div>

            {/* Error Display */}
            {displayError && (
              <div className="brutal-card p-4 mb-6 bg-[var(--error-bg)] border-2 border-red-700">
                <p className="text-red-700 text-sm font-mono">{displayError}</p>
                {error && (
                  <button
                    type="button"
                    onClick={() => {
                      reset();
                      setLocalError(null);
                    }}
                    className="text-xs underline mt-2"
                  >
                    Clear error
                  </button>
                )}
              </div>
            )}

            {/* Transaction Status */}
            {isPending && (
              <div className="brutal-card p-4 mb-6 bg-blue-50 border-2 border-blue-600">
                <p className="text-blue-700 text-sm font-mono flex items-center gap-2">
                  <span className="brutal-pulse">●</span>
                  Waiting for wallet confirmation...
                </p>
              </div>
            )}

            {isConfirming && (
              <div className="brutal-card p-4 mb-6 bg-blue-50 border-2 border-blue-600">
                <p className="text-blue-700 text-sm font-mono flex items-center gap-2">
                  <span className="brutal-pulse">●</span>
                  Transaction submitted! Waiting for confirmation...
                </p>
                {hash && (
                  <a
                    href={`${contractConfig?.explorer}/tx/${hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs underline mt-2 block"
                  >
                    View on explorer →
                  </a>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleStake}
              disabled={isPending || isConfirming || !learningGoal.trim()}
              className="brutal-btn w-full py-5 text-lg"
            >
              {isPending
                ? "Confirm in Wallet..."
                : isConfirming
                ? "Confirming..."
                : `Commit & Stake ${stakeAmount} ETH`}
            </button>

            <p className="text-center text-sm text-[var(--muted-foreground)] mt-4 font-mono">
              No commitment, no progress. Let's make it real.
            </p>

            {/* Debug Info (hidden in production) */}
            {process.env.NODE_ENV === "development" && (
              <details className="mt-8 text-xs text-[var(--muted-foreground)]">
                <summary className="cursor-pointer">Debug Info</summary>
                <pre className="mt-2 p-4 bg-[var(--muted)] overflow-auto">
                  {JSON.stringify(
                    {
                      chainId,
                      isSupported,
                      hasContract,
                      contractAddress: contractConfig?.address,
                      walletConnected: isConnected,
                      address,
                      balance: balance
                        ? formatEther(balance.value)
                        : "loading",
                    },
                    null,
                    2
                  )}
                </pre>
              </details>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-black mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-mono text-[var(--muted-foreground)]">
              StakeCommit - Cooperative Learning Accountability
            </p>
            <div className="flex gap-4 text-sm">
              <Link href="/dashboard" className="hover:underline">
                Dashboard
              </Link>
              <Link href="/optimizer" className="hover:underline">
                Optimizer
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
