import { http, createConfig } from "wagmi";
import { baseSepolia, arbitrumSepolia } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";
import { defineChain } from "viem";

// WalletConnect project ID (get from https://cloud.walletconnect.com)
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "";

// Local Anvil chain
const anvil = defineChain({
  id: 31337,
  name: "Anvil Local",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["http://127.0.0.1:8545"] },
  },
});

export const config = createConfig({
  chains: [anvil, baseSepolia, arbitrumSepolia],
  connectors: [
    injected(),
    ...(projectId
      ? [
          walletConnect({
            projectId,
            metadata: {
              name: "StakeCommit",
              description: "AI-verified learning commitment platform",
              url: "https://stakecommit.vercel.app",
              icons: ["https://stakecommit.vercel.app/icon.png"],
            },
          }),
        ]
      : []),
  ],
  transports: {
    [anvil.id]: http(),
    [baseSepolia.id]: http(),
    [arbitrumSepolia.id]: http(),
  },
});

// Chain configurations with additional metadata
export const chainConfig = {
  [anvil.id]: {
    name: "Anvil Local",
    explorer: "",
    faucet: "",
  },
  [baseSepolia.id]: {
    name: "Base Sepolia",
    explorer: "https://sepolia.basescan.org",
    faucet: "https://www.alchemy.com/faucets/base-sepolia",
  },
  [arbitrumSepolia.id]: {
    name: "Arbitrum Sepolia",
    explorer: "https://sepolia.arbiscan.io",
    faucet: "https://www.alchemy.com/faucets/arbitrum-sepolia",
  },
} as const;

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}
