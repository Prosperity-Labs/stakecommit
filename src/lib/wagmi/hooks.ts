import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther, formatEther } from "viem";
import { StakeCommitABI, getContractConfig } from "../contracts";

// Hook to get user's commitment
export function useCommitment(address: `0x${string}` | undefined, chainId: number) {
  const contractConfig = getContractConfig(chainId);

  return useReadContract({
    address: contractConfig?.address as `0x${string}`,
    abi: StakeCommitABI,
    functionName: "getCommitment",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!contractConfig?.address,
    },
  });
}

// Hook to get user's progress
export function useProgress(address: `0x${string}` | undefined, chainId: number) {
  const contractConfig = getContractConfig(chainId);

  return useReadContract({
    address: contractConfig?.address as `0x${string}`,
    abi: StakeCommitABI,
    functionName: "getProgress",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!contractConfig?.address,
    },
  });
}

// Hook to check if user can release stake
export function useCanRelease(address: `0x${string}` | undefined, chainId: number) {
  const contractConfig = getContractConfig(chainId);

  return useReadContract({
    address: contractConfig?.address as `0x${string}`,
    abi: StakeCommitABI,
    functionName: "canRelease",
    args: address ? [address] : undefined,
    query: {
      enabled: !!address && !!contractConfig?.address,
    },
  });
}

// Hook to get week proof
export function useWeekProof(
  address: `0x${string}` | undefined,
  week: number,
  chainId: number
) {
  const contractConfig = getContractConfig(chainId);

  return useReadContract({
    address: contractConfig?.address as `0x${string}`,
    abi: StakeCommitABI,
    functionName: "getWeekProof",
    args: address ? [address, BigInt(week)] : undefined,
    query: {
      enabled: !!address && !!contractConfig?.address && week > 0,
    },
  });
}

// Hook to stake ETH
export function useStake(chainId: number) {
  const contractConfig = getContractConfig(chainId);
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const stake = async (weeks: number, learningGoal: string, amountEth: string) => {
    if (!contractConfig?.address) throw new Error("Contract not configured");

    writeContract({
      address: contractConfig.address as `0x${string}`,
      abi: StakeCommitABI,
      functionName: "stake",
      args: [BigInt(weeks), learningGoal],
      value: parseEther(amountEth),
    });
  };

  return {
    stake,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

// Hook to submit proof
export function useSubmitProof(chainId: number) {
  const contractConfig = getContractConfig(chainId);
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const submitProof = async (week: number, proofURI: string) => {
    if (!contractConfig?.address) throw new Error("Contract not configured");

    writeContract({
      address: contractConfig.address as `0x${string}`,
      abi: StakeCommitABI,
      functionName: "submitProof",
      args: [BigInt(week), proofURI],
    });
  };

  return {
    submitProof,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

// Hook to release stake
export function useRelease(chainId: number) {
  const contractConfig = getContractConfig(chainId);
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const release = async () => {
    if (!contractConfig?.address) throw new Error("Contract not configured");

    writeContract({
      address: contractConfig.address as `0x${string}`,
      abi: StakeCommitABI,
      functionName: "release",
    });
  };

  return {
    release,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

// Utility to format commitment data
export function formatCommitment(commitment: any) {
  if (!commitment) return null;

  return {
    user: commitment.user,
    stakeAmount: formatEther(commitment.stakeAmount),
    totalWeeks: Number(commitment.totalWeeks),
    completedWeeks: Number(commitment.completedWeeks),
    failedWeeks: Number(commitment.failedWeeks),
    startTime: new Date(Number(commitment.startTime) * 1000),
    released: commitment.released,
    forfeited: commitment.forfeited,
    learningGoal: commitment.learningGoal,
  };
}
