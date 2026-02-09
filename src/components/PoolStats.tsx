"use client";

import { formatEther } from "viem";

interface PoolStatsProps {
  poolFunds: bigint;
  completers: number;
  activeLearners: number;
  totalStaked: bigint;
  userStake?: string;
}

// Format ETH value to max 6 decimal places, removing trailing zeros
function formatEthValue(value: string): string {
  const num = parseFloat(value);
  if (num === 0) return "0";
  // Use up to 6 decimals, but remove trailing zeros
  return parseFloat(num.toFixed(6)).toString();
}

export default function PoolStats({
  poolFunds,
  completers,
  activeLearners,
  totalStaked,
  userStake,
}: PoolStatsProps) {
  const poolFundsEth = formatEthValue(formatEther(poolFunds));
  const totalStakedEth = formatEthValue(formatEther(totalStaked));
  const estimatedBonus =
    completers > 0 ? formatEthValue(formatEther(poolFunds / BigInt(completers || 1))) : "0";

  return (
    <div className="brutal-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black uppercase tracking-tight">
          Community Pool
        </h2>
        <span className="brutal-badge">January 2026</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="brutal-stat border-2 border-black">
          <div className="brutal-stat-value">{activeLearners}</div>
          <div className="brutal-stat-label">Active Learners</div>
        </div>

        <div className="brutal-stat border-2 border-black">
          <div className="brutal-stat-value">{totalStakedEth}</div>
          <div className="brutal-stat-label">Total Staked (ETH)</div>
        </div>

        <div className="brutal-stat border-2 border-black bg-[var(--success-bg)]">
          <div className="brutal-stat-value text-green-700">{completers}</div>
          <div className="brutal-stat-label">Completed</div>
        </div>

        <div className="brutal-stat border-2 border-black bg-[var(--warning-bg)]">
          <div className="brutal-stat-value text-amber-700">{poolFundsEth}</div>
          <div className="brutal-stat-label">Pool (ETH)</div>
        </div>
      </div>

      {userStake && parseFloat(userStake) > 0 && (
        <div className="brutal-card-inverted p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm uppercase tracking-wide opacity-70">
                Your Estimated Bonus
              </p>
              <p className="text-2xl font-black truncate">{estimatedBonus} ETH</p>
            </div>
            <div className="sm:text-right min-w-0 flex-shrink-0">
              <p className="text-sm uppercase tracking-wide opacity-70">
                If You Complete
              </p>
              <p className="text-lg font-bold">
                {formatEthValue(userStake)} + {estimatedBonus} ETH
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 p-4 bg-[var(--muted)] border-2 border-black">
        <p className="text-sm">
          <strong>How it works:</strong> Failed stakes go to the community pool.
          When you complete your commitment, you get your stake back{" "}
          <span className="font-bold">PLUS</span> a share of the pool.
        </p>
      </div>
    </div>
  );
}
