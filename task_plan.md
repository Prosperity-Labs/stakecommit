# StakeCommit Hackathon - Task Plan

**Project:** StakeCommit - AI-Verified Learning Commitment Platform
**Deadline:** Monday, January 27, 2026 - 12:00 PM
**Tagline:** Commit to Learn. Stake to Prove. Build to Master.

---

## Current Status

| Phase | Status | Notes |
|-------|--------|-------|
| Phase 1: Core Evaluation | `complete` | All 5 tasks done |
| Phase 1.5: UI Polish | `pending` | 2 hours |
| Phase 2: Smart Contracts | `pending` | Hours 8-16, Using Foundry |
| Phase 3: Opik Showcase | `pending` | Hours 16-24 |
| Phase 4: Submission | `pending` | Hours 24-36 |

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
