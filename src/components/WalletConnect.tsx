"use client";

import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from "wagmi";
import { chainConfig } from "@/lib/wagmi/config";
import { SUPPORTED_CHAINS } from "@/lib/contracts";

export default function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { switchChain, isPending: isSwitching } = useSwitchChain();

  const currentChain = chainConfig[chainId as keyof typeof chainConfig];
  const isSupported = SUPPORTED_CHAINS.includes(chainId);

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-4">
        {/* Chain Selector */}
        <div className="flex items-center gap-2">
          <select
            value={chainId}
            onChange={(e) => switchChain({ chainId: Number(e.target.value) as 31337 | 84532 | 421614 })}
            disabled={isSwitching}
            className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-white"
          >
            {Object.entries(chainConfig).map(([id, config]) => (
              <option key={id} value={id}>
                {config.name}
              </option>
            ))}
          </select>
          {!isSupported && (
            <span className="text-xs text-yellow-500">Unsupported chain</span>
          )}
        </div>

        {/* Address Display */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
          <a
            href={`${currentChain?.explorer}/address/${address}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Disconnect Button */}
        <button
          onClick={() => disconnect()}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium transition-colors"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      {connectors.map((connector) => (
        <button
          key={connector.uid}
          onClick={() => connect({ connector })}
          disabled={isPending}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 rounded-lg text-sm font-medium transition-colors"
        >
          {isPending ? "Connecting..." : `Connect ${connector.name}`}
        </button>
      ))}
    </div>
  );
}
