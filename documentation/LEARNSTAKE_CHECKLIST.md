# LearnStake - 48 Hour Execution Checklist

## Current Status
- **Time Started**: Sunday Jan 26, 2026 - 11:38 AM
- **Deadline**: Monday Jan 27, 2026 - 12:00 PM (submission cutoff)
- **Hours Available**: ~24 hours (accounting for sleep/breaks)

---

## Phase 1: Foundation (Hours 0-8) ⏰ TONIGHT

### Setup (30 minutes) ✓
- [ ] Create project directory: `mkdir learnstake && cd learnstake`
- [ ] Initialize Next.js: `npx create-next-app@latest . --typescript --tailwind --app`
- [ ] Install dependencies:
  ```bash
  npm install @anthropic-ai/sdk opik wagmi viem @rainbow-me/rainbowkit
  ```
- [ ] Create `.env.local` with API keys
- [ ] Test Anthropic API connection
- [ ] Test Opik connection

### Claude Evaluation Engine (4 hours)
- [ ] Create `lib/ai/claude.ts` - API client wrapper
- [ ] Create `lib/ai/prompts.ts` - Evaluation prompts for 4 metrics
- [ ] Create `app/api/evaluate/route.ts` - Evaluation endpoint
- [ ] Implement structured output parsing (JSON mode)
- [ ] Test with sample learning proof text
- [ ] **Checkpoint**: Submit text → get 4 scores back

### Opik Integration (3 hours)  
- [ ] Create `lib/opik/client.ts` - Configure Opik
- [ ] Create `lib/opik/metrics.ts` - Custom metrics classes
- [ ] Add `@track` decorator to evaluation function
- [ ] Create test dataset (10 examples):
  - 4 high-quality learning proofs
  - 3 gaming attempts
  - 3 edge cases (crisis, PII, etc)
- [ ] Run evaluations, verify traces in Opik dashboard
- [ ] **Checkpoint**: See traces + scores in Opik UI

### Simple Frontend (1 hour)
- [ ] Create `app/submit/page.tsx` - Submission form
- [ ] Create `app/results/page.tsx` - Display scores
- [ ] Basic Tailwind styling
- [ ] **Checkpoint**: Full flow works end-to-end

**END OF NIGHT GOAL**: AI evaluation working, Opik tracking everything

---

## Phase 2: Blockchain (Hours 8-16) ⏰ SUNDAY MORNING

### Smart Contract (4 hours)
- [ ] Install Foundry: `curl -L https://foundry.paradigm.xyz | bash && foundryup`
- [ ] Initialize: `forge init contracts`
- [ ] Create `contracts/src/LearningStake.sol`:
  - Struct for Commitment
  - `createCommitment()` payable function
  - `submitProof()` function  
  - `evaluate()` oracle callback
  - `release()` and `forfeit()` functions
- [ ] Write tests in `contracts/test/LearningStake.t.sol`
- [ ] Run tests: `forge test -vvv`
- [ ] **Checkpoint**: All contract tests pass

### Multi-Chain Deployment (2 hours)
- [ ] Create `contracts/script/Deploy.s.sol`
- [ ] Deploy to Base Sepolia:
  ```bash
  forge script script/Deploy.s.sol:DeployScript --rpc-url $BASE_SEPOLIA_RPC_URL --broadcast
  ```
- [ ] Deploy to Arbitrum Sepolia:
  ```bash
  forge script script/Deploy.s.sol:DeployScript --rpc-url $ARBITRUM_SEPOLIA_RPC_URL --broadcast
  ```
- [ ] Verify contracts on explorers
- [ ] Save contract addresses
- [ ] **Checkpoint**: Contracts live on both chains

### Frontend Integration (2 hours)
- [ ] Create `lib/chain/wagmi-config.ts` - Multi-chain config
- [ ] Create `lib/chain/abi.ts` - Export contract ABIs
- [ ] Create `app/stake/page.tsx` - Create commitment flow
- [ ] Add RainbowKit wallet connection
- [ ] Test staking flow on testnet
- [ ] **Checkpoint**: Can stake ETH via UI

**MID-DAY GOAL**: Full onchain flow working

---

## Phase 3: Opik Showcase (Hours 16-24) ⏰ SUNDAY AFTERNOON

### Optimization Loop (4 hours) - THE KILLER FEATURE
- [ ] Create `lib/opik/datasets.ts` - Load regression test dataset
- [ ] Expand test dataset to 20 examples:
  - 8 high quality (varied domains: coding, writing, design)
  - 8 gaming attempts (different tactics)
  - 4 edge cases
- [ ] Label dataset with expected scores
- [ ] Run baseline evaluation, record scores
- [ ] Install optimizer: `pip install opik-optimizer`
- [ ] Create `scripts/optimize.py`:
  ```python
  from opik_optimizer import MetaPromptOptimizer
  optimizer = MetaPromptOptimizer(model="claude-opus-4-5-20251101")
  result = optimizer.optimize_prompt(
      dataset=test_dataset,
      metric=authenticity_metric,
      prompt=initial_prompt,
      max_trials=10
  )
  ```
- [ ] Run optimization
- [ ] Document improvement: "Baseline: X% → Optimized: Y%"
- [ ] Screenshot Opik dashboard showing experiments
- [ ] **Checkpoint**: Clear before/after improvement

### Farcaster Frame (3 hours)
- [ ] Install: `npm install @farcaster/frame-sdk`
- [ ] Create `app/api/frame/route.ts` - Frame metadata
- [ ] Create `public/frames/` - Frame images
- [ ] Build simple frame:
  - Shows learning commitment
  - Current progress (X/4 weeks)
  - Score from last submission
  - "Join me" button
- [ ] Test frame in Warpcast
- [ ] **Checkpoint**: Frame renders in Farcaster

### Dashboard (1 hour)
- [ ] Create `app/dashboard/page.tsx`
- [ ] Embed Opik metrics:
  - Evaluation count
  - Score distributions
  - Optimization improvements
- [ ] Add multi-chain deployment status
- [ ] **Checkpoint**: Pretty dashboard for demo

**END OF DAY GOAL**: Compelling demo ready

---

## Phase 4: Submission (Hours 24-36) ⏰ MONDAY

### Demo Video (3 hours)
- [ ] Write script hitting these points:
  1. Problem: $400B, 3% completion
  2. Solution: AI-verified learning stakes
  3. Demo: Submit proof → evaluation → Opik tracking
  4. Optimization: Show improvement loop
  5. Multi-chain: Base + Arbitrum deployment
  6. Social: Farcaster frame
- [ ] Record screen with Loom/OBS
- [ ] Keep under 5 minutes
- [ ] Edit for clarity
- [ ] Upload to YouTube (unlisted)
- [ ] **Checkpoint**: Demo video URL ready

### Documentation (2 hours)
- [ ] Write `README.md`:
  - Problem statement
  - How it works
  - Tech stack
  - Opik integration highlights
  - Setup instructions
  - Demo links
- [ ] Create `ARCHITECTURE.md` - System diagram
- [ ] Add inline code comments
- [ ] Deploy to Vercel for live demo
- [ ] **Checkpoint**: GitHub repo polished

### Submit (1 hour)
- [ ] Fill out Anthropic hackathon form
- [ ] Include:
  - GitHub repo URL
  - Demo video
  - Live demo URL (if deployed)
  - Opik dashboard screenshots
  - Team info
- [ ] Double-check all requirements met
- [ ] Submit before 12:00 PM deadline
- [ ] **Checkpoint**: SUBMITTED ✓

---

## Contingency Plans

### If Behind Schedule

**Cut these features (in order)**:
1. Farcaster Frame (save for post-hackathon)
2. Multi-chain (just Base)
3. Complex UI (focus on functionality)

**Must-haves for submission**:
- ✅ Working evaluation with Opik tracking
- ✅ Optimization loop showing improvement
- ✅ Smart contract (even if just Base testnet)
- ✅ Basic demo video
- ✅ README

### If Stuck on Something

**2-Hour Rule**: If blocked on anything for >2 hours:
1. Document the blocker
2. Implement a workaround
3. Move to next task
4. Come back later with fresh eyes

### Common Blockers & Solutions

**Opik connection issues**:
- Workaround: Use local logging, show manual optimization
- Fix: Check API key, workspace name, network

**Smart contract deployment fails**:
- Workaround: Use mock contract, focus on AI
- Fix: Check RPC URL, deployer has testnet ETH

**Claude API rate limits**:
- Workaround: Cache responses, use smaller test set
- Fix: Upgrade API tier or use mock responses

---

## Quality Checkpoints

### Before Phase 2
- [ ] Can I submit a learning proof and get 4 scores?
- [ ] Are traces visible in Opik dashboard?
- [ ] Do scores make sense (high = good, low = gaming)?

### Before Phase 3  
- [ ] Can I stake real testnet ETH?
- [ ] Does evaluation trigger onchain action?
- [ ] Are contracts verified on explorer?

### Before Phase 4
- [ ] Does optimization show clear improvement?
- [ ] Is the improvement documented with numbers?
- [ ] Can someone else run the demo?

### Before Submission
- [ ] Does demo video tell the story clearly?
- [ ] Is GitHub repo public and clean?
- [ ] Do all links work?
- [ ] Have I tested the submission form?

---

## Success Metrics

### Minimum Viable Submission
- Working AI evaluation
- Opik tracking/optimization
- Smart contract deployed
- Demo video
- Documented code

### Competitive Submission  
- Above +
- Multiple metrics optimized
- Multi-chain deployment
- Farcaster integration
- Production-quality dashboard

### Winning Submission
- Above +
- Real usage data (dogfooding)
- Clear before/after metrics
- Impressive Opik experiments
- Strong narrative (wellbeing angle)

---

## Post-Submission Actions (Week 2)

- [ ] Deploy to Base mainnet
- [ ] Post on Farcaster about building it
- [ ] Get 5 friends to try it
- [ ] Nominate for Base Builder Grant
- [ ] Start Arbitrum hackathon prep (due Feb 12)

---

## Notes for Claude Code

When you start building:
1. Read this entire checklist
2. Begin with Phase 1, Task 1
3. Check off each task as completed
4. Stop at end of each phase for validation
5. Refer to LEARNSTAKE_BRIEF.md for technical details

**Remember**: Done is better than perfect. Ship working code, iterate later.
