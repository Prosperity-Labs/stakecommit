# StakeCommit Hackathon - Task Plan

**Project:** StakeCommit - AI-Verified Learning Commitment Platform
**Deadline:** Monday, January 27, 2026 - 12:00 PM
**Tagline:** Commit to Learn. Stake to Prove. Build to Master.

---

## Current Status

| Phase | Status | Notes |
|-------|--------|-------|
| Phase 1: Core Evaluation | `complete` | All 5 tasks done |
| Phase 1.5: UI Polish | `complete` | Brutalist design applied |
| Phase 2: Smart Contracts | `complete` | Base Sepolia deployed |
| Phase 3: Opik Showcase | `complete` | Optimizer page ready |
| Phase 4: Cooperative Mechanics | `in_progress` | Mutual aid pool + dashboard |
| Phase 5: Submission | `pending` | Hours 24-36 |

---

## PHASE 4: Cooperative Mechanics (NEW)

### Task 4.1: Mutual Aid Smart Contract - `complete`
- [x] Create StakeCommitMutualAid.sol
- [x] Monthly pool tracking
- [x] Bonus calculation for completers
- [x] Supporter system

### Task 4.2: Pool Stats Component - `complete`
- [x] Create PoolStats.tsx component
- [x] Show active learners, total staked
- [x] Show pool funds from failed stakes
- [x] Show estimated bonus per completer

### Task 4.3: Week Progress Component - `complete`
- [x] Create WeekProgress.tsx component
- [x] Visual week bubbles (passed/failed/current/locked)
- [x] Progress legend

### Task 4.4: Improved Submission Form - `complete`
- [x] Create SubmissionForm.tsx component
- [x] Character count with 400 minimum
- [x] Evaluation criteria display
- [x] Tips section
- [x] Optional links (GitHub, demo)

### Task 4.5: Dashboard Update - `complete`
- [x] Apply brutalist design
- [x] Integrate PoolStats component
- [x] Integrate WeekProgress component
- [x] Integrate SubmissionForm component
- [x] Add cooperative messaging

### Task 4.6: Stake Page Update - `complete`
- [x] Apply brutalist design to stake page
- [x] Add supporter input section
- [x] Show community pool info
- [x] Improve stake amount selection

### Task 4.7: Contract Integration - `pending`
- [ ] Add hooks for mutual aid contract
- [ ] Connect pool stats to real data
- [ ] Deploy StakeCommitMutualAid.sol

---

## Files Created/Modified in Phase 4

### New Files:
- `foundry/src/StakeCommitMutualAid.sol` - Mutual aid smart contract
- `src/components/PoolStats.tsx` - Community pool statistics component
- `src/components/WeekProgress.tsx` - Visual week progress bubbles
- `src/components/SubmissionForm.tsx` - Improved submission form with char count

### Modified Files:
- `src/app/dashboard/page.tsx` - Brutalist design + cooperative features
- `src/app/stake/page.tsx` - Brutalist design + supporter input

---

## PHASE 1: Core Evaluation (Hours 0-8)

### Task 1.1: Project Setup - `complete`
- [x] Convert to Next.js 14 with TypeScript
- [x] Install: @anthropic-ai/sdk, opik, wagmi, viem, @tanstack/react-query
- [x] Create .env.local with placeholder keys
- [x] Test dev server

### Task 1.2: Claude API Integration - `complete`
- [x] Create lib/ai/types.ts
- [x] Create lib/ai/prompts.ts
- [x] Create lib/ai/evaluator.ts
- [x] 4-dimensional scoring (authenticity, depth, application, progress)

### Task 1.3: Opik Configuration - `complete`
- [x] Create lib/opik/client.ts
- [x] Create lib/opik/metrics.ts
- [x] Create lib/opik/traced-evaluator.ts
- [x] Tracing wrapper for evaluations

### Task 1.4: Test Dataset Creation - `pending`
- [ ] Create lib/data/test-dataset.ts
- [ ] 8 authentic learning proofs
- [ ] 8 gaming attempts
- [ ] 4 edge cases

### Task 1.5: Simple Submission UI - `pending`
- [ ] Create app/submit/page.tsx
- [ ] Create components/EvaluationResults.tsx
- [ ] Create app/api/evaluate/route.ts
- [ ] Add loading states

---

## Files Created

```
src/
├── lib/
│   ├── ai/
│   │   ├── types.ts         ✓
│   │   ├── prompts.ts       ✓
│   │   └── evaluator.ts     ✓
│   ├── opik/
│   │   ├── client.ts        ✓
│   │   ├── metrics.ts       ✓
│   │   └── traced-evaluator.ts ✓
│   └── data/
│       └── test-dataset.ts  (pending)
├── components/
│   └── EvaluationResults.tsx (pending)
└── app/
    ├── submit/page.tsx      (pending)
    └── api/evaluate/route.ts (pending)
```

---

## Errors Encountered

| Error | Attempt | Resolution |
|-------|---------|------------|
| create-next-app conflicts | 1 | Created in /tmp then copied |

---

## Next Steps

1. Complete Task 1.4 (test dataset)
2. Complete Task 1.5 (submission UI + API)
3. Test end-to-end flow
4. **MILESTONE 1:** Notify user for testing
