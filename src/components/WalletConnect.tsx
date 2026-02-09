"use client";

import {
  useAccount,
  useConnect,
  useDisconnect,
  useChainId,
  useSwitchChain,
  useBalance,
} from "wagmi";
import { formatEther } from "viem";
import { chainConfig } from "@/lib/wagmi/config";
import { SUPPORTED_CHAINS, getContractConfig } from "@/lib/contracts";

export default function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending, error: connectError } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { switchChain, isPending: isSwitching, error: switchError } = useSwitchChain();
  const { data: balance } = useBalance({ address });

  const currentChain = chainConfig[chainId as keyof typeof chainConfig];
  const isSupported = SUPPORTED_CHAINS.includes(chainId);
  const contractConfig = getContractConfig(chainId);
  const hasContract = !!contractConfig?.address;

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        {/* Chain Selector */}
        <div className="relative">
          <select
            value={chainId}
            onChange={(e) =>
              switchChain({
                chainId: Number(e.target.value) as 31337 | 84532 | 421614,
              })
            }
            disabled={isSwitching}
            className="brutal-input py-2 pr-8 text-sm appearance-none cursor-pointer"
          >
            {Object.entries(chainConfig).map(([id, config]) => (
              <option key={id} value={id}>
                {config.name}
              </option>
            ))}
          </select>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            ▼
          </div>
        </div>

        {/* Status Indicator */}
        {!isSupported ? (
          <span className="brutal-badge brutal-badge-warning text-xs">
            UNSUPPORTED
          </span>
        ) : !hasContract ? (
          <span className="brutal-badge brutal-badge-warning text-xs">
            NO CONTRACT
          </span>
        ) : (
          <span className="brutal-badge brutal-badge-success text-xs">
            READY
          </span>
        )}

        {/* Address + Balance */}
        <div className="brutal-card px-3 py-2 flex items-center gap-3">
          <span className="font-mono text-sm">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
          {balance && (
            <span className="text-sm text-[var(--muted-foreground)]">
              {parseFloat(formatEther(balance.value)).toFixed(4)} ETH
            </span>
          )}
          {currentChain?.explorer && (
            <a
              href={`${currentChain.explorer}/address/${address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70"
              title="View on Explorer"
            >
              ↗
            </a>
          )}
        </div>

        {/* Disconnect Button */}
        <button
          onClick={() => disconnect()}
          className="brutal-btn-outline brutal-btn py-2 text-xs"
        >
          Disconnect
        </button>
      </div>
    );
  }

  // Filter to preferred connectors
  const preferredConnectors = connectors.filter(
    (c) => c.id === "injected" || c.id === "metaMask" || c.id === "walletConnect"
  );

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        {preferredConnectors.length > 0 ? (
          preferredConnectors.map((connector) => (
            <button
              key={connector.uid}
              onClick={() => connect({ connector })}
              disabled={isPending}
              className="brutal-btn"
            >
              {isPending ? (
                "Connecting..."
              ) : connector.id === "injected" || connector.id === "metaMask" ? (
                "Connect Wallet"
              ) : (
                `Connect ${connector.name}`
              )}
            </button>
          ))
        ) : (
          <button
            onClick={() => connectors[0] && connect({ connector: connectors[0] })}
            disabled={isPending || connectors.length === 0}
            className="brutal-btn"
          >
            {isPending ? "Connecting..." : "Connect Wallet"}
          </button>
        )}
      </div>

      {connectError && (
        <p className="text-xs text-red-600 font-mono">
          {connectError.message.slice(0, 50)}...
        </p>
      )}
    </div>
  );
}
