"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider as WagmiProviderBase } from "wagmi";
import { config } from "@/lib/wagmi/config";
import { useState, Component, ReactNode } from "react";

// Error boundary to catch DOM manipulation errors from wallet libraries
class WalletErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    // Check if it's the known removeChild error from wallet interactions
    if (error.message?.includes("removeChild")) {
      console.warn("Caught wallet DOM error, recovering...", error.message);
      return { hasError: false, error: null }; // Don't show error for this case
    }
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log but don't crash for wallet-related DOM errors
    if (error.message?.includes("removeChild") || error.message?.includes("insertBefore")) {
      console.warn("Wallet DOM conflict (safe to ignore):", error.message);
      // Reset error state after a brief delay
      setTimeout(() => this.setState({ hasError: false, error: null }), 100);
      return;
    }
    console.error("WagmiProvider error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        <div className="p-4 bg-red-50 border-2 border-red-500 rounded">
          <p className="text-red-700 font-bold">Wallet Error</p>
          <p className="text-red-600 text-sm">{this.state.error.message}</p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="mt-2 px-4 py-2 bg-red-600 text-white text-sm rounded"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function WagmiProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <WalletErrorBoundary>
      <WagmiProviderBase config={config}>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </WagmiProviderBase>
    </WalletErrorBoundary>
  );
}
