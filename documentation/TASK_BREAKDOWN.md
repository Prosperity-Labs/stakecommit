# LearnStake Hackathon: Complete Task Breakdown

**Deadline:** Monday, January 27, 2026 - 12:00 PM  
**Available Time:** 48 hours (accounting for breaks: ~36 hours actual work)  
**Current Time:** Sunday, January 26, 2026 - 4:30 PM

---

## BUILD LOOP

```
        ┌─────────────────────────────────────┐
        │         LEARNSTAKE LOOP             │
        └─────────────────────────────────────┘
                         │
                         ↓
        ┌─────────────────────────────────────┐
        │   01  │  EVALUATE  │  Claude + Opik  │
        └─────────────────────────────────────┘
                         │
                         ↓
        ┌─────────────────────────────────────┐
        │   02  │  CONTRACT  │  Base + Arb    │
        └─────────────────────────────────────┘
                         │
                         ↓
        ┌─────────────────────────────────────┐
        │   03  │  OPTIMIZE  │  Agent Loop    │
        └─────────────────────────────────────┘
                         │
                         ↓
        ┌─────────────────────────────────────┐
        │   04  │  SUBMIT    │  Demo + Docs   │
        └─────────────────────────────────────┘
                         │
                         ↓
        ┌─────────────────────────────────────┐
        │   05  │  ITERATE   │  Week 1 Feb 3  │
        └─────────────────────────────────────┘
                         │
                         ↓
        ┌─────────────────────────────────────┐
        │   06  │  SCALE     │  Grants        │
        └─────────────────────────────────────┘
                         │
                         └──────────┐
                                    │
                         ┌──────────┘
                         ↓
                    [LOOP BACK]
```

---

## PHASE 1: CORE EVALUATION (Hours 0-8)

### Goal
Working evaluation system with Opik integration. User submits text → Claude evaluates → Opik tracks → UI shows scores.

### Tasks

#### Task 1.1: Project Setup (30min)
```bash
DELIVERABLE: Next.js 14 project with all dependencies installed

SUBTASKS:
- [ ] npx create-next-app@latest learnstake --typescript --tailwind --app
- [ ] cd learnstake && npm install
- [ ] Install Anthropic SDK: npm install @anthropic-ai/sdk
- [ ] Install Opik: npm install opik
- [ ] Install Wagmi + Viem: npm install wagmi viem @tanstack/react-query
- [ ] Create .env.local with placeholder keys
- [ ] Test dev server: npm run dev

SUCCESS CRITERIA:
✓ App runs on localhost:3000
✓ All dependencies installed without errors
✓ TypeScript compiles
```

#### Task 1.2: Claude API Integration (1hr)
```bash
DELIVERABLE: Working evaluation function with 4-dimensional scoring

FILE: lib/ai/evaluator.ts

CODE STRUCTURE:
- evaluateLearningProof(text: string, week: number)
  → Returns { authenticity, depth, application, progress }
- Uses Claude Opus 4.5
- Structured JSON output
- Error handling

TEST:
Submit sample text → Get back 4 scores (0-100 each)

SUCCESS CRITERIA:
✓ Function returns 4 scores
✓ Scores are numbers between 0-100
✓ Includes reasoning for each score
```

#### Task 1.3: Opik Configuration (1.5hrs)
```bash
DELIVERABLE: Opik client tracking every evaluation

FILE: lib/opik/client.ts
FILE: lib/opik/metrics.ts

FEATURES:
- Initialize Opik client
- Create 4 custom metrics (authenticity, depth, application, progress)
- @track decorator for evaluation function
- Log full trace: input, output, scores, metadata

TEST:
Run evaluation → Check Opik dashboard → See trace with all 4 metrics

SUCCESS CRITERIA:
✓ Traces appear in Opik Cloud
✓ All 4 metrics logged
✓ Input/output visible
✓ Metadata includes week, timestamp
```

#### Task 1.4: Test Dataset Creation (1hr)
```bash
DELIVERABLE: 20 hand-labeled examples for evaluation

FILE: lib/data/test-dataset.ts

STRUCTURE:
- 8 high-quality learning proofs (varied domains)
- 8 gaming attempts (AI-generated, copy-paste, shallow)
- 4 edge cases (crisis mentions, ambiguous quality)

Each example:
{
  id: string,
  text: string,
  label: "authentic" | "gaming" | "edge",
  expected_scores: { authenticity, depth, application, progress },
  notes: string
}

SUCCESS CRITERIA:
✓ 20 diverse examples
✓ Labels are accurate
✓ Expected scores make sense
```

#### Task 1.5: Simple Submission UI (2hrs)
```bash
DELIVERABLE: Working UI for submit → evaluate → show results

FILES:
- app/submit/page.tsx (submission form)
- components/EvaluationResults.tsx (display scores)
- app/api/evaluate/route.ts (API endpoint)

FLOW:
1. User enters text
2. Clicks "Evaluate"
3. Loading state
4. Shows 4 scores with reasoning
5. Displays Opik trace link

TEST:
End-to-end: Submit → Evaluate → See results → Check Opik

SUCCESS CRITERIA:
✓ Form works
✓ Evaluation runs
✓ Results display clearly
✓ Opik trace link works
✓ Error handling
```

---

## PHASE 2: SMART CONTRACTS (Hours 8-16)

### Goal
Working smart contracts on Base + Arbitrum with frontend stake/release flow.

### Tasks

#### Task 2.1: Smart Contract Development (2hrs)
```bash
DELIVERABLE: LearningStake.sol with escrow pattern

FILE: contracts/LearningStake.sol

FEATURES:
- stake(uint256 weeks) - User stakes ETH
- submitProof(uint256 weekNumber, string memory proofURI) - Submit proof
- evaluate(address user, uint256 week, bool passed) - Called by backend
- release() - Release stake if all weeks passed
- forfeit() - Forfeit stake if missed deadline

TESTS:
- Hardhat test suite
- Deployment script

SUCCESS CRITERIA:
✓ Contract compiles
✓ Tests pass
✓ Gas estimates reasonable
```

#### Task 2.2: Deploy to Base Sepolia (1hr)
```bash
DELIVERABLE: Contract deployed on Base Sepolia testnet

SETUP:
- Hardhat config for Base Sepolia
- Get Base Sepolia ETH from faucet
- Deploy script

VERIFY:
- Contract address
- Verified on BaseScan
- Can interact via Etherscan

SUCCESS CRITERIA:
✓ Deployed successfully
✓ Contract verified
✓ Address saved in .env
```

#### Task 2.3: Deploy to Arbitrum Sepolia (1hr)
```bash
DELIVERABLE: Same contract on Arbitrum Sepolia

SETUP:
- Hardhat config for Arbitrum Sepolia
- Get Arbitrum Sepolia ETH
- Deploy script

VERIFY:
- Contract address
- Verified on Arbiscan
- Can interact

SUCCESS CRITERIA:
✓ Deployed successfully
✓ Contract verified
✓ Address saved in .env
```

#### Task 2.4: Wagmi Frontend Integration (2hrs)
```bash
DELIVERABLE: Multi-chain wallet connection

FILES:
- lib/wagmi/config.ts (Wagmi configuration)
- components/WalletConnect.tsx (Connect button)
- lib/contracts/abi.ts (Contract ABIs)

FEATURES:
- RainbowKit or ConnectKit UI
- Support Base + Arbitrum
- Chain switching
- Contract read/write hooks

TEST:
- Connect wallet
- Switch between Base/Arbitrum
- Read contract state

SUCCESS CRITERIA:
✓ Wallet connects
✓ Can switch chains
✓ Contract interactions work
```

#### Task 2.5: Stake Flow Implementation (2hrs)
```bash
DELIVERABLE: Complete stake → submit → release UI

FILES:
- app/stake/page.tsx (Staking interface)
- components/StakeForm.tsx
- components/ProofSubmission.tsx

FLOW:
1. User connects wallet
2. Enters stake amount
3. Confirms transaction
4. Stake recorded onchain
5. Can submit proofs for each week
6. Release stake when complete

TEST:
Full flow on testnet with real transactions

SUCCESS CRITERIA:
✓ Can stake ETH
✓ Stake shows in UI
✓ Can submit proofs
✓ Can release stake
✓ Error handling for all steps
```

---

## PHASE 3: OPIK SHOWCASE (Hours 16-24)

### Goal
Demonstrate Opik Agent Optimizer improving evaluation prompts over time.

### Tasks

#### Task 3.1: Expand Test Dataset (1hr)
```bash
DELIVERABLE: 20+ examples with diverse scenarios

FILE: lib/data/test-dataset.ts (expanded)

ADD:
- More edge cases
- Different learning domains
- Varied writing styles
- Multiple gaming tactics

SUCCESS CRITERIA:
✓ 20+ total examples
✓ Covers main scenarios
✓ Labels accurate
```

#### Task 3.2: Baseline Evaluation Run (1hr)
```bash
DELIVERABLE: Baseline accuracy metrics on test dataset

FILE: scripts/run-baseline.ts

PROCESS:
1. Run all 20 examples through evaluator
2. Compare AI scores vs expected labels
3. Calculate accuracy per dimension
4. Log all results to Opik

OUTPUT:
- Baseline accuracy: X%
- False positives: Y
- False negatives: Z
- Opik experiment ID

SUCCESS CRITERIA:
✓ All examples evaluated
✓ Results in Opik
✓ Baseline metrics clear
```

#### Task 3.3: Agent Optimizer Implementation (3hrs)
```bash
DELIVERABLE: Opik Agent Optimizer improving prompts

FILE: scripts/optimize-prompts.ts

SETUP:
- Import OpikAgentOptimizer
- Configure for LLM-as-judge task
- Run 10 trials
- Track improvement

PROCESS:
1. Start with baseline prompt
2. Optimizer generates variants
3. Test each on dataset
4. Select best performing
5. Iterate 10 times

OUTPUT:
- Optimized prompt
- Improvement graph
- Before/after comparison

SUCCESS CRITERIA:
✓ Optimizer runs successfully
✓ Shows measurable improvement
✓ Final prompt better than baseline
✓ Results in Opik dashboard
```

#### Task 3.4: L.E.A.R.N Path Demo (2hrs)
```bash
DELIVERABLE: Your personal learning path displayed

FILES:
- lib/learning/example-paths.ts (your knowledge graphs path)
- app/path/page.tsx (display page)

CONTENT:
- 4-week Knowledge Graphs + Neuroscience path
- Your actual deliverables
- Success criteria
- Personal motivation

STYLING:
- Clean, minimal design
- Week-by-week breakdown
- Note: "This is Aleksa's real commitment"

SUCCESS CRITERIA:
✓ Path displays beautifully
✓ Shows all 4 weeks
✓ Personal touch clear
✓ Connects to main app
```

#### Task 3.5: Opik Dashboard Setup (1hr)
```bash
DELIVERABLE: Embedded Opik visualizations in app

FILE: app/dashboard/page.tsx

FEATURES:
- Evaluation metrics over time
- Optimization improvement graph
- Recent traces
- Custom metrics breakdown

IF TIME:
- Embed Opik iframe
- Or screenshot and display static

SUCCESS CRITERIA:
✓ Dashboard shows Opik data
✓ Visually clean
✓ Tells the story of improvement
```

---

## PHASE 4: SUBMISSION (Hours 24-36)

### Goal
Polished demo, documentation, and submission before deadline.

### Tasks

#### Task 4.1: Demo Video (2hrs)
```bash
DELIVERABLE: 5-minute demo video

SCRIPT:
1. The Problem (30s)
   - $400B education market
   - 97% don't finish courses
   - No accountability

2. The Solution (1min)
   - LearnStake: Stake → Learn → Prove → Release
   - Show the flow
   - Highlight Opik integration

3. Technical Demo (2.5min)
   - Submit learning proof
   - Show evaluation process
   - Display 4-dimensional scores
   - Open Opik dashboard
   - Show optimization improvement
   - Demonstrate smart contract flow

4. Personal Dogfooding (30s)
   - "I'm using it myself"
   - Show your learning path
   - Week 1 due Feb 3

5. Future Vision (30s)
   - Grant roadmap
   - Multi-chain expansion
   - Community features

TOOLS:
- Loom or OBS
- Demo on localhost
- Pre-prepare examples

SUCCESS CRITERIA:
✓ Under 5 minutes
✓ Clear value proposition
✓ Technical depth shown
✓ Opik showcase prominent
✓ Personal story compelling
```

#### Task 4.2: Documentation (2hrs)
```bash
DELIVERABLE: Complete README with all sections

FILE: README.md

SECTIONS:
1. Hero
   - "LearnStake: Proven Learning, Onchain"
   - One-line pitch
   - Link to demo video

2. The Problem
   - Statistics
   - Why existing solutions fail

3. Our Solution
   - Stake + Verify + Release
   - 4-dimensional AI evaluation

4. Opik Integration (KEY SECTION)
   - Why we chose Opik
   - Custom metrics implementation
   - Optimization loop
   - Before/after results

5. Technical Stack
   - All technologies used
   - Architecture diagram

6. Dogfooding
   - Link to your learning path
   - "Using it myself"
   - Week 1 timeline

7. Getting Started
   - Installation
   - Environment variables
   - Run locally

8. Smart Contracts
   - Deployed addresses (Base + Arbitrum)
   - Contract ABIs
   - How to interact

9. Future Roadmap
   - AI-generated paths
   - More learning frameworks
   - Grant applications

10. Team
    - Your info
    - Project context

SUCCESS CRITERIA:
✓ All sections complete
✓ Screenshots included
✓ Code examples where relevant
✓ Links work
✓ Professional but authentic tone
```

#### Task 4.3: Deploy to Vercel (1hr)
```bash
DELIVERABLE: Live production deployment

STEPS:
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy
5. Test production

VERIFY:
- All features work
- Opik traces logging
- Wallet connection works
- Contract interactions work

SUCCESS CRITERIA:
✓ Deployed successfully
✓ Custom domain (optional)
✓ All features functional
✓ Fast loading
```

#### Task 4.4: QA Testing (1.5hrs)
```bash
DELIVERABLE: Everything works end-to-end

TEST CHECKLIST:
- [ ] Submission form works
- [ ] Evaluation returns scores
- [ ] Opik traces appear
- [ ] Wallet connects (Base + Arbitrum)
- [ ] Can stake ETH on testnet
- [ ] Can submit proofs onchain
- [ ] Can release stake
- [ ] Learning path displays
- [ ] Dashboard shows data
- [ ] All links work
- [ ] Mobile responsive
- [ ] Error handling works
- [ ] Demo video plays

FIX:
Any bugs found during testing

SUCCESS CRITERIA:
✓ No critical bugs
✓ All major features work
✓ Ready to demo
```

#### Task 4.5: Submit Before Deadline (30min)
```bash
DELIVERABLE: Submitted to hackathon before 12:00 PM Monday

SUBMISSION FORM:
- Project name: LearnStake
- Description: (Use UPDATED_HACKATHON_DESCRIPTIONS.md - Medium version)
- Demo URL: (Vercel link)
- Video URL: (Loom link)
- GitHub repo: (Public repo)
- Smart contracts: (Base + Arbitrum addresses)

DOUBLE-CHECK:
- All links work
- Video is public
- Repo is public
- README is complete

SUCCESS CRITERIA:
✓ Submitted before deadline
✓ All fields complete
✓ Confirmation received
```

---

## CRITICAL DECISION POINTS

### Decision 1: Agent SDK?
**Question:** Use Anthropic Agent SDK for evaluation?  
**Recommendation:** NO - Use direct API calls  
**Reason:** Faster to build, clearer Opik story, less complexity  
**If Behind:** Definitely no

### Decision 2: L.E.A.R.N Integration?
**Question:** Build full L.E.A.R.N path feature?  
**Recommendation:** Build Option B (mini demo with your path)  
**Time:** 2 hours  
**If Behind:** Pitch only in README, skip building

### Decision 3: Multi-Chain?
**Question:** Deploy to both Base + Arbitrum?  
**Recommendation:** YES if Phase 1-2 go smoothly  
**Reason:** Opens multiple grant opportunities  
**If Behind:** Just Base is fine

### Decision 4: Behind Schedule?
**Question:** What to cut if running late?  
**Priority Order:**
1. KEEP: Core evaluation + Opik (must-have)
2. KEEP: At least one smart contract
3. CUT: Second chain deployment
4. CUT: L.E.A.R.N demo (pitch only)
5. CUT: Farcaster Frame
6. CUT: Polish/styling

---

## SUCCESS METRICS

### Minimum Viable (Must Ship)
- ✓ Working evaluation with 4 dimensions
- ✓ Opik tracking every evaluation
- ✓ Test dataset (20 examples)
- ✓ Smart contract on one chain
- ✓ Basic UI (submit → results)
- ✓ Demo video
- ✓ README
- ✓ Submitted before deadline

### Competitive (Target)
- ✓ All above
- ✓ Opik Agent Optimizer showing improvement
- ✓ Smart contracts on both chains
- ✓ Your learning path demo
- ✓ Polished UI
- ✓ Strong documentation

### Winning (Stretch)
- ✓ All above
- ✓ Dramatic optimization improvement
- ✓ Beautiful dashboard with Opik data
- ✓ Farcaster Frame
- ✓ Professional video with editing
- ✓ Comprehensive README with diagrams

---

## TIME TRACKING

Track your time against this plan:
- Phase 1: Should complete by Hour 8
- Phase 2: Should complete by Hour 16
- Phase 3: Should complete by Hour 24
- Phase 4: Should complete by Hour 36

**If you're behind by more than 2 hours at any checkpoint, start cutting scope per Decision 4.**

---

## FINAL CHECKLIST

Before submission, verify:
- [ ] GitHub repo is public
- [ ] README is complete
- [ ] Demo video is public and <5min
- [ ] All links in README work
- [ ] .env.example shows required variables
- [ ] Smart contract addresses documented
- [ ] Opik dashboard accessible
- [ ] Deployed to Vercel
- [ ] Tested end-to-end
- [ ] Submitted to hackathon portal

---

**NOW GO BUILD.** 🚀

Use this document as your source of truth. Check off tasks as you complete them. Adjust timeline as needed. Ship something real.
