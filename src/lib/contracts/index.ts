// StakeCommit Contract Configuration
import StakeCommitABI from "./StakeCommitABI.json";

export { StakeCommitABI };

// Contract addresses (filled in after deployment)
export const CONTRACTS = {
  anvil: {
    chainId: 31337,
    address: process.env.NEXT_PUBLIC_ANVIL_CONTRACT_ADDRESS || "",
    name: "Anvil Local",
    explorer: "",
  },
  baseSepolia: {
    chainId: 84532,
    address: process.env.NEXT_PUBLIC_BASE_CONTRACT_ADDRESS || "",
    name: "Base Sepolia",
    explorer: "https://sepolia.basescan.org",
  },
  arbitrumSepolia: {
    chainId: 421614,
    address: process.env.NEXT_PUBLIC_ARBITRUM_CONTRACT_ADDRESS || "",
    name: "Arbitrum Sepolia",
    explorer: "https://sepolia.arbiscan.io",
  },
} as const;

// Get contract config by chain ID
export function getContractConfig(chainId: number) {
  if (chainId === CONTRACTS.anvil.chainId) {
    return CONTRACTS.anvil;
  }
  if (chainId === CONTRACTS.baseSepolia.chainId) {
    return CONTRACTS.baseSepolia;
  }
  if (chainId === CONTRACTS.arbitrumSepolia.chainId) {
    return CONTRACTS.arbitrumSepolia;
  }
  return null;
}

// Supported chain IDs
export const SUPPORTED_CHAINS = [
  CONTRACTS.anvil.chainId,
  CONTRACTS.baseSepolia.chainId,
  CONTRACTS.arbitrumSepolia.chainId,
];
