# StakeCommit - Progress Log

## Session: January 26, 2026

**Last Updated:** Ready for fresh session - user wants to share docs first

---

## Quick Start for New Session

```bash
# Terminal 1 - Start Anvil (local blockchain)
cd foundry && anvil

# Terminal 2 - Deploy contract (if needed)
cd foundry && forge script script/DeployAnvil.s.sol --rpc-url http://127.0.0.1:8545 --broadcast

# Terminal 3 - Run app
npm run dev
```

**Test Account (MetaMask):**
- Private Key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- Has 10,000 ETH on Anvil
- Add network: RPC `http://127.0.0.1:8545`, Chain ID `31337`

---

## Current State: NEARLY COMPLETE

### All Pages Built

| Route | Purpose | Status |
|-------|---------|--------|
| `/` | Landing page | Done |
| `/stake` | Make commitment (black/white design) | Done |
| `/path` | Learning journey with locked weeks | Done |
| `/submit` | Submit proof for AI evaluation | Done |
| `/dashboard` | View commitment status | Done |
| `/optimizer` | Opik Agent Optimizer showcase | Done |
| `/test` | Run 20-example test suite | Done |

### Core Features Complete

- Next.js 14 with App Router, TypeScript, Tailwind
- Claude AI evaluator (4 dimensions: authenticity, depth, application, progress)
- Opik integration (UUID v7, batch traces)
- Smart contract (StakeCommit.sol) with 24 passing tests
- Wagmi wallet integration
- Test dataset: 20 hand-labeled examples (8 authentic, 8 gaming, 4 edge)

### Contract Addresses

| Network | Address | Min Stake |
|---------|---------|-----------|
| Anvil Local | `0xa513E6E4b8f2a923D98304ec87F64353C4D5C853` | 0.0001 ETH |
| Base Sepolia | `0x84A41B39320490568CbDECc4F261977eaA6439B9` | 0.0001 ETH |

---

## Remaining for Hackathon Submission

| Task | Priority | Est. Time |
|------|----------|-----------|
| README.md | High | 15 min |
| Demo video (1-2 min) | High | 30 min |
| Vercel deploy | High | 10 min |

---

## Key Files

### Frontend
- `src/app/page.tsx` - Landing page
- `src/app/stake/page.tsx` - Staking form (black/white design)
- `src/app/path/page.tsx` - Learning journey with weeks
- `src/app/submit/page.tsx` - Proof submission
- `src/app/dashboard/page.tsx` - User dashboard
- `src/app/optimizer/page.tsx` - Opik showcase
- `src/app/test/page.tsx` - Test suite (20 examples)
- `src/app/api/evaluate/route.ts` - Evaluation API

### AI/Opik
- `src/lib/ai/evaluator.ts` - Claude evaluation logic
- `src/lib/opik/client.ts` - Opik Cloud integration (UUID v7)
- `datasets/stakecommit-test-dataset.ts` - 20 labeled examples

### Smart Contracts
- `foundry/src/StakeCommit.sol` - Main contract
- `foundry/test/StakeCommit.t.sol` - 24 tests
- `foundry/script/DeployAnvil.s.sol` - Local deployment
- `foundry/script/Deploy.s.sol` - Testnet deployment

### Web3
- `src/lib/wagmi/config.ts` - Chain config (Anvil, Base, Arbitrum)
- `src/lib/wagmi/hooks.ts` - useStake, useCommitment, etc.
- `src/lib/contracts/index.ts` - Contract addresses

### Scripts
- `scripts/opik-optimizer.py` - Python script for prompt optimization

---

## Environment Variables (.env.local)

```
ANTHROPIC_API_KEY=sk-ant-api03-...
OPIK_API_KEY=Wq6ZyZNgB5c3bdpcp1cNd7zRN
OPIK_WORKSPACE=stakecommit
NEXT_PUBLIC_ANVIL_CONTRACT_ADDRESS=0xa513E6E4b8f2a923D98304ec87F64353C4D5C853
NEXT_PUBLIC_BASE_CONTRACT_ADDRESS=0x84A41B39320490568CbDECc4F261977eaA6439B9
```

---

## Known Issues / Notes

1. **One commitment per address** - Contract enforces single active commitment
2. **NEXT_PUBLIC_ env vars** - Require server restart to take effect
3. **Opik traces** - Working with UUID v7 format, batch endpoint
4. **JSON parsing** - Claude sometimes wraps JSON in markdown blocks (handled)

---

## Hackathon Deadline

**Monday, January 27, 2026 - 12:00 PM**

Priority:
1. Demo video showing: stake → submit proof → AI evaluation → Opik dashboard
2. README with screenshots
3. Vercel deployment
