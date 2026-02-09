import {
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
  useAccount,
} from "wagmi";
import { parseEther, formatEther } from "viem";
import { StakeCommitABI, getContractConfig } from "../contracts";

// Hook to get user's commitment
export function useCommitment(
  address: `0x${string}` | undefined,
  chainId: number
) {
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
export function useProgress(
  address: `0x${string}` | undefined,
  chainId: number
) {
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
export function useCanRelease(
  address: `0x${string}` | undefined,
  chainId: number
) {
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
  const {
    writeContract,
    writeContractAsync,
    data: hash,
    isPending,
    error,
    reset,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess,
    isError: isConfirmError,
  } = useWaitForTransactionReceipt({
    hash,
  });

  const stake = async (
    weeks: number,
    learningGoal: string,
    amountEth: string
  ) => {
    if (!contractConfig?.address) {
      throw new Error("Contract not configured for this network");
    }

    try {
      const result = await writeContractAsync({
        address: contractConfig.address as `0x${string}`,
        abi: StakeCommitABI,
        functionName: "stake",
        args: [BigInt(weeks), learningGoal],
        value: parseEther(amountEth),
      });
      return result;
    } catch (err) {
      console.error("Stake transaction failed:", err);
      throw err;
    }
  };

  return {
    stake,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    isConfirmError,
    error,
    reset,
  };
}

// Hook to submit proof
export function useSubmitProof(chainId: number) {
  const contractConfig = getContractConfig(chainId);
  const {
    writeContract,
    writeContractAsync,
    data: hash,
    isPending,
    error,
    reset,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess,
    isError: isConfirmError,
  } = useWaitForTransactionReceipt({
    hash,
  });

  const submitProof = async (week: number, proofURI: string) => {
    if (!contractConfig?.address) {
      throw new Error("Contract not configured for this network");
    }

    try {
      const result = await writeContractAsync({
        address: contractConfig.address as `0x${string}`,
        abi: StakeCommitABI,
        functionName: "submitProof",
        args: [BigInt(week), proofURI],
      });
      return result;
    } catch (err) {
      console.error("Submit proof transaction failed:", err);
      throw err;
    }
  };

  return {
    submitProof,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    isConfirmError,
    error,
    reset,
  };
}

// Hook to release stake
export function useRelease(chainId: number) {
  const contractConfig = getContractConfig(chainId);
  const {
    writeContract,
    writeContractAsync,
    data: hash,
    isPending,
    error,
    reset,
  } = useWriteContract();

  const {
    isLoading: isConfirming,
    isSuccess,
    isError: isConfirmError,
  } = useWaitForTransactionReceipt({
    hash,
  });

  const release = async () => {
    if (!contractConfig?.address) {
      throw new Error("Contract not configured for this network");
    }

    try {
      const result = await writeContractAsync({
        address: contractConfig.address as `0x${string}`,
        abi: StakeCommitABI,
        functionName: "release",
      });
      return result;
    } catch (err) {
      console.error("Release transaction failed:", err);
      throw err;
    }
  };

  return {
    release,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    isConfirmError,
    error,
    reset,
  };
}

// Utility to format commitment data
export function formatCommitment(commitment: any) {
  if (!commitment) return null;

  // Handle the case where commitment is an array (tuple return)
  if (Array.isArray(commitment)) {
    return {
      user: commitment[0],
      stakeAmount: formatEther(commitment[1] || BigInt(0)),
      totalWeeks: Number(commitment[2] || 0),
      completedWeeks: Number(commitment[3] || 0),
      failedWeeks: Number(commitment[4] || 0),
      startTime: new Date(Number(commitment[5] || 0) * 1000),
      released: commitment[6] || false,
      forfeited: commitment[7] || false,
      learningGoal: commitment[8] || "",
    };
  }

  return {
    user: commitment.user,
    stakeAmount: formatEther(commitment.stakeAmount || BigInt(0)),
    totalWeeks: Number(commitment.totalWeeks || 0),
    completedWeeks: Number(commitment.completedWeeks || 0),
    failedWeeks: Number(commitment.failedWeeks || 0),
    startTime: new Date(Number(commitment.startTime || 0) * 1000),
    released: commitment.released || false,
    forfeited: commitment.forfeited || false,
    learningGoal: commitment.learningGoal || "",
  };
}
