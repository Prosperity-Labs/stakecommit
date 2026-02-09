"use client";

import Link from "next/link";
import { useAccount, useChainId } from "wagmi";
import WalletConnect from "@/components/WalletConnect";
import PoolStats from "@/components/PoolStats";
import WeekProgress from "@/components/WeekProgress";
import {
  useCommitment,
  useProgress,
  useCanRelease,
  useRelease,
  formatCommitment,
} from "@/lib/wagmi/hooks";
import { getContractConfig, SUPPORTED_CHAINS } from "@/lib/contracts";

// Mock pool data for demo (will be replaced with real contract data)
const MOCK_POOL_DATA = {
  poolFunds: BigInt("350000000000000000"), // 0.35 ETH
  completers: 12,
  activeLearners: 47,
  totalStaked: BigInt("2350000000000000000"), // 2.35 ETH
};

export default function DashboardPage() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();

  const { data: commitmentData, refetch: refetchCommitment } = useCommitment(
    address,
    chainId
  );
  const { data: progressData, refetch: refetchProgress } = useProgress(
    address,
    chainId
  );
  const { data: canReleaseData, refetch: refetchCanRelease } = useCanRelease(
    address,
    chainId
  );

  const {
    release,
    isPending: isReleasing,
    isSuccess: releaseSuccess,
    hash: releaseHash,
    error: releaseError,
  } = useRelease(chainId);

  const contractConfig = getContractConfig(chainId);
  const isSupported = SUPPORTED_CHAINS.includes(chainId);

  const commitment = formatCommitment(commitmentData);
  const canRelease = canReleaseData as boolean | undefined;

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
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tighter">
              STAKECOMMIT
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/stake"
              className="text-sm font-bold uppercase tracking-wide hover:underline"
            >
              New Commitment
            </Link>
            <WalletConnect />
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-black uppercase tracking-tight">
            Your Dashboard
          </h1>
          <button onClick={refetchAll} className="brutal-btn-outline brutal-btn">
            Refresh
          </button>
        </div>

        {!isConnected ? (
          <div className="brutal-card p-12 text-center">
            <div className="text-6xl mb-6">🔗</div>
            <h2 className="text-2xl font-black uppercase mb-4">
              Connect Your Wallet
            </h2>
            <p className="text-[var(--muted-foreground)] mb-8 max-w-md mx-auto">
              Connect your wallet to view your commitment and track your
              learning progress.
            </p>
            <div className="flex justify-center">
              <WalletConnect />
            </div>
          </div>
        ) : !isSupported || !contractConfig?.address ? (
          <div className="brutal-card p-12 text-center bg-[var(--warning-bg)]">
            <div className="text-6xl mb-6">⚠️</div>
            <h2 className="text-2xl font-black uppercase mb-4">
              {!isSupported ? "Unsupported Network" : "Contract Not Deployed"}
            </h2>
            <p className="max-w-md mx-auto">
              Please switch to Base Sepolia to use StakeCommit.
            </p>
          </div>
        ) : !commitment || commitment.stakeAmount === "0" ? (
          <div className="brutal-card p-12 text-center">
            <div className="text-6xl mb-6">📝</div>
            <h2 className="text-2xl font-black uppercase mb-4">
              No Active Commitment
            </h2>
            <p className="text-[var(--muted-foreground)] mb-8 max-w-md mx-auto">
              You haven't made a learning commitment yet. Start your journey
              today!
            </p>
            <Link href="/stake" className="brutal-btn">
              Make a Commitment
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="brutal-card-inverted p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm uppercase tracking-wide opacity-70 mb-2">
                    Your Learning Journey
                  </p>
                  <h2 className="text-3xl font-black mb-4">
                    {commitment.learningGoal}
                  </h2>
                  <div className="flex gap-6 text-sm">
                    <div>
                      <span className="opacity-70">Stake:</span>{" "}
                      <span className="font-bold">{commitment.stakeAmount} ETH</span>
                    </div>
                    <div>
                      <span className="opacity-70">Started:</span>{" "}
                      <span className="font-bold">
                        {commitment.startTime.toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <span className="opacity-70">Status:</span>{" "}
                      <span
                        className={`font-bold ${
                          commitment.released
                            ? "text-green-400"
                            : commitment.forfeited
                            ? "text-red-400"
                            : "text-blue-400"
                        }`}
                      >
                        {commitment.released
                          ? "COMPLETE"
                          : commitment.forfeited
                          ? "FORFEITED"
                          : "ACTIVE"}
                      </span>
                    </div>
                  </div>
                </div>

                {!commitment.released && !commitment.forfeited && (
                  <Link href="#submit" className="brutal-btn bg-white text-black">
                    Submit Proof
                  </Link>
                )}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Week Progress */}
              <WeekProgress
                totalWeeks={commitment.totalWeeks}
                completedWeeks={commitment.completedWeeks}
                failedWeeks={commitment.failedWeeks}
              />

              {/* Pool Stats */}
              <PoolStats
                poolFunds={MOCK_POOL_DATA.poolFunds}
                completers={MOCK_POOL_DATA.completers}
                activeLearners={MOCK_POOL_DATA.activeLearners}
                totalStaked={MOCK_POOL_DATA.totalStaked}
                userStake={commitment.stakeAmount}
              />
            </div>

            {/* Submit Proof Section */}
            {!commitment.released && !commitment.forfeited && (
              <div id="submit" className="brutal-card p-8">
                <h3 className="text-2xl font-black uppercase mb-4">
                  Submit Week {commitment.completedWeeks + 1} Proof
                </h3>
                <p className="text-[var(--muted-foreground)] mb-6">
                  Share what you learned this week. AI will evaluate for authenticity,
                  depth, application, and progress. Pass 75%+ weeks to get your stake back!
                </p>
                <Link
                  href={`/submit?week=${commitment.completedWeeks + 1}&goal=${encodeURIComponent(commitment.learningGoal)}`}
                  className="brutal-btn inline-block"
                >
                  Submit Week {commitment.completedWeeks + 1} →
                </Link>
              </div>
            )}

            {/* Release Section */}
            {canRelease && !commitment.released && !commitment.forfeited && (
              <div className="brutal-card p-8 bg-[var(--success-bg)]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black uppercase mb-2 text-green-700">
                      🎉 Congratulations!
                    </h3>
                    <p className="text-green-800">
                      You've completed all {commitment.totalWeeks} weeks. Claim
                      your {commitment.stakeAmount} ETH back + your bonus from the
                      community pool!
                    </p>
                  </div>

                  <button
                    onClick={handleRelease}
                    disabled={isReleasing}
                    className="brutal-btn bg-green-700 text-white border-green-700"
                  >
                    {isReleasing ? "Releasing..." : "Claim Stake + Bonus"}
                  </button>
                </div>

                {releaseError && (
                  <div className="mt-4 p-4 bg-[var(--error-bg)] border-2 border-red-700">
                    <p className="text-red-700 text-sm">{releaseError.message}</p>
                  </div>
                )}

                {releaseSuccess && releaseHash && (
                  <div className="mt-4 p-4 bg-white border-2 border-green-700">
                    <p className="text-green-700 font-bold mb-2">
                      Stake Released!
                    </p>
                    <a
                      href={`${contractConfig?.explorer}/tx/${releaseHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm underline hover:no-underline"
                    >
                      View transaction →
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Forfeited Notice */}
            {commitment.forfeited && (
              <div className="brutal-card p-8 bg-[var(--error-bg)] text-center">
                <div className="text-6xl mb-4">😔</div>
                <h3 className="text-2xl font-black uppercase mb-2 text-red-700">
                  Commitment Forfeited
                </h3>
                <p className="text-red-800 max-w-md mx-auto">
                  Your stake of {commitment.stakeAmount} ETH was forfeited. But
                  don't give up - your stake went to the community pool to help
                  other learners succeed!
                </p>
                <Link href="/stake" className="brutal-btn mt-6">
                  Try Again
                </Link>
              </div>
            )}

            {/* Released Notice */}
            {commitment.released && (
              <div className="brutal-card p-8 bg-[var(--success-bg)] text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-black uppercase mb-2 text-green-700">
                  Commitment Complete!
                </h3>
                <p className="text-green-800 max-w-md mx-auto">
                  You successfully completed your learning goal and received your
                  stake back. Keep learning!
                </p>
                <Link href="/stake" className="brutal-btn mt-6">
                  Start New Journey
                </Link>
              </div>
            )}
          </div>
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
              <Link href="/optimizer" className="hover:underline">
                Optimizer
              </Link>
              <Link href="/submit" className="hover:underline">
                Evaluate
              </Link>
              <Link href="/path" className="hover:underline">
                Learning Path
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
