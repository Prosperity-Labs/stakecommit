import type { Metadata } from "next";
import { Space_Mono, Inter } from "next/font/google";
import "./globals.css";
import WagmiProvider from "@/components/WagmiProvider";

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-space-mono",
  subsets: ["latin"],
});

const inter = Inter({
  weight: ["400", "700", "900"],
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StakeCommit - AI-Verified Learning Commitments",
  description: "Commit to learn. Stake to prove. Build to master. AI-powered learning verification with financial stakes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceMono.variable} ${inter.variable} antialiased`}
      >
        <WagmiProvider>{children}</WagmiProvider>
      </body>
    </html>
  );
}
