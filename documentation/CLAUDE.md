# CLAUDE.md - StakeCommit Hackathon Project

**READ THIS FIRST BEFORE DOING ANYTHING**

---

## PROJECT OVERVIEW

**Name:** StakeCommit  
**Tagline:** Commit to Learn. Stake to Prove. Build to Master.  
**Deadline:** Monday, January 27, 2026 - 12:00 PM (Anthropic/Opik Hackathon)  
**Builder:** Aleksa (Founder & CTO, Prosperity Ventures)

**The Mission:** Build a working AI-verified learning commitment platform that uses financial stakes + Claude evaluation + Opik observability to solve the $400B online education incompletion problem (97% of courses are never finished).

---

## WHAT WE'RE BUILDING

### Core Product Flow

1. **User commits** to learning something (e.g., "Knowledge Graphs + Cognitive Neuroscience")
2. **User stakes** cryptocurrency (0.05 ETH) on completing 4 weekly deliverables
3. **Each week:** User submits proof of learning (text, code, projects)
4. **Claude AI evaluates** across 4 dimensions: Authenticity, Depth, Application, Progress
5. **Opik tracks** every evaluation with custom metrics and traces
6. **Smart contract** releases stake if all weeks pass, forfeits if user fails
7. **User gets** stake back + onchain proof of competence

### The Differentiator (Hackathon Focus)

**Opik Integration Showcase:**
- Custom LLM-as-judge metrics for each evaluation dimension
- Comprehensive tracing of every evaluation
- **Agent Optimizer** improving evaluation prompts over time
- Test dataset with before/after accuracy comparison

### The Personal Proof (Marketing Gold)

I'm (Aleksa) dogfooding my own product:
- Staked ETH on learning knowledge graphs + cognitive neuroscience
- 4-week learning path created
- Week 1 submission due Feb 3, 2026
- My own AI will judge if I actually learned or faked it

**This creates ongoing validation** - judges can follow my progress post-hackathon.

---

## TECH STACK

**Frontend:**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Wagmi + Viem (multi-chain wallet support)
- React hooks

**AI Layer:**
- Claude Opus 4.5 (via Anthropic API)
- Opik Cloud for observability
- Custom metrics: authenticity, depth, application, progress
- Agent Optimizer for prompt improvement

**Smart Contracts:**
- Solidity (escrow pattern)
- Base Sepolia testnet
- Arbitrum Sepolia testnet (if time permits)
- Hardhat for deployment

**Deployment:**
- Vercel (frontend)
- Ethereum testnets (contracts)

---

## PLANNING DOCUMENTS IN THIS DIRECTORY

You have access to these files - read them as needed:

1. **TASK_BREAKDOWN.md** - Complete 20-task checklist (your execution guide)
2. **LEARNSTAKE_BRIEF.md** - Full project specification
3. **OPIK_GUIDE.md** - Technical reference with copy-paste code
4. **LEARNSTAKE_LEARN_ADDON.md** - L.E.A.R.N framework integration (Option B)
5. **DECISION_LEARN_INTEGRATION.md** - Quick decision guide
6. **ALEKSA_LEARNING_PATH.md** - My 4-week dogfooding journey
7. **UPDATED_HACKATHON_DESCRIPTIONS.md** - All pitch variations
8. **LEARNSTAKE_CHECKLIST.md** - Hour-by-hour plan

**How to use them:**
- Start with TASK_BREAKDOWN.md (master task list)
- Reference OPIK_GUIDE.md when implementing Opik
- Use DECISION_LEARN_INTEGRATION.md when making choices
- Copy pitch from UPDATED_HACKATHON_DESCRIPTIONS.md for README

---

## BUILD DECISIONS (ALREADY MADE)

### Decision 1: NO Agent SDK
**Reason:** Time constraint (48 hours), simpler is faster  
**Implementation:** Use direct `@anthropic-ai/sdk` API calls  
**Future:** Add Agent SDK post-hackathon for multi-tool orchestration

### Decision 2: YES to L.E.A.R.N Path (Option B)
**What to build:** Mini demo with my actual learning path (2 hours)  
**Files:** lib/learning/example-paths.ts + app/path/page.tsx  
**Content:** My knowledge graphs + cognitive neuroscience 4-week journey  
**Why:** Authentic dogfooding story, differentiated pitch

### Decision 3: Multi-Chain (Conditional)
**Primary:** Deploy to Base Sepolia (required)  
**Secondary:** Deploy to Arbitrum Sepolia (if Phases 1-2 go smoothly)  
**Reason:** Multiple grant opportunities, same codebase  
**Cut if behind schedule**

### Decision 4: Scope Cutting Priority
If behind by 2+ hours at any checkpoint, cut in this order:
1. KEEP: Core evaluation + Opik (must-have)
2. KEEP: Smart contract on Base (minimum viable)
3. CUT: Arbitrum deployment (nice-to-have)
4. CUT: L.E.A.R.N demo (pitch only in README)
5. CUT: Farcaster Frame (post-hackathon)
6. CUT: UI polish (working > pretty)

---

## YOUR EXECUTION PLAN

### Use planning-with-files Skill

**Create this structure:**
```
.plan/
├── MAIN_PLAN.md       # Overall project goals
├── PHASE_1_TASKS.md   # Current phase tasks
├── PHASE_2_TASKS.md   # Next phase (created when ready)
├── COMPLETED.md       # Checked-off tasks
├── BLOCKERS.md        # Issues to resolve
└── NOTES.md           # Random observations
```

### Phase Breakdown

**PHASE 1 (Hours 0-8): CORE EVALUATION**
- Read TASK_BREAKDOWN.md → Section "PHASE 1"
- Execute all 5 tasks in sequence
- Test end-to-end before moving on
- Checkpoint: Working evaluation + Opik traces

**PHASE 2 (Hours 8-16): SMART CONTRACTS**
- Read TASK_BREAKDOWN.md → Section "PHASE 2"
- Execute tasks 2.1, 2.2
- Decision point: Multi-chain? (check time)
- Complete Wagmi integration
- Checkpoint: Can stake ETH on testnet

**PHASE 3 (Hours 16-24): OPIK SHOWCASE**
- Read TASK_BREAKDOWN.md → Section "PHASE 3"
- Execute dataset expansion + baseline
- **Key:** Agent Optimizer showing improvement
- Decision point: Build L.E.A.R.N demo? (2hrs)
- Checkpoint: Optimization results visible in Opik

**PHASE 4 (Hours 24-36): SUBMISSION**
- Read TASK_BREAKDOWN.md → Section "PHASE 4"
- Record demo video
- Write comprehensive README
- Deploy to Vercel
- QA test everything
- **SUBMIT before 12pm Monday**

---

## KEY IMPLEMENTATION DETAILS

### Evaluation Function (Core Innovation)

```typescript
// lib/ai/evaluator.ts
export async function evaluateLearningProof(
  proofText: string,
  weekNumber: number
): Promise<EvaluationResult> {
  
  // Use direct Claude API call (NOT Agent SDK)
  const response = await anthropic.messages.create({
    model: "claude-opus-4-5-20251101",
    max_tokens: 2000,
    messages: [{
      role: "user",
      content: `Evaluate this Week ${weekNumber} learning proof across 4 dimensions:

DIMENSIONS:
1. Authenticity (0-100): Is this genuinely in the user's words or AI-generated/copied?
2. Depth (0-100): Surface understanding vs conceptual mastery?
3. Application (0-100): Theory only vs building real projects?
4. Progress (0-100): Stuck vs advancing week-over-week?

STUDENT'S SUBMISSION:
${proofText}

Respond ONLY with valid JSON:
{
  "authenticity": {"score": 0-100, "reasoning": "..."},
  "depth": {"score": 0-100, "reasoning": "..."},
  "application": {"score": 0-100, "reasoning": "..."},
  "progress": {"score": 0-100, "reasoning": "..."},
  "overall": 0-100,
  "passed": true/false
}`
    }]
  });
  
  // Parse JSON response
  const result = JSON.parse(response.content[0].text);
  
  // Log to Opik
  await opik.trace({
    name: "learning_evaluation",
    input: { proofText, weekNumber },
    output: result,
    metadata: { model: "claude-opus-4-5", timestamp: new Date() }
  });
  
  return result;
}
```

### Opik Custom Metrics

```typescript
// lib/opik/metrics.ts
import { Opik } from "opik";

const opik = new Opik({
  apiKey: process.env.OPIK_API_KEY,
  workspace: process.env.OPIK_WORKSPACE
});

// Define custom metrics
export const authenticityMetric = opik.metric({
  name: "authenticity_score",
  type: "llm_as_judge",
  description: "Detects AI-generated vs genuine learning"
});

export const depthMetric = opik.metric({
  name: "depth_score", 
  type: "llm_as_judge",
  description: "Measures conceptual understanding vs surface-level"
});

export const applicationMetric = opik.metric({
  name: "application_score",
  type: "llm_as_judge", 
  description: "Requires working projects vs just theory"
});

export const progressMetric = opik.metric({
  name: "progress_score",
  type: "llm_as_judge",
  description: "Tracks week-over-week skill advancement"
});
```

**Reference OPIK_GUIDE.md for complete implementation details.**

### Smart Contract (Simplified Escrow)

```solidity
// src/StakeCommit.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract StakeCommit {
    struct Commitment {
        address user;
        uint256 stakeAmount;
        uint256 totalWeeks;
        uint256 completedWeeks;
        bool released;
    }
    
    mapping(address => Commitment) public commitments;
    address public owner;
    
    constructor() {
        owner = msg.sender;
    }
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    function stake(uint256 _weeks) external payable {
        require(msg.value > 0, "Must stake ETH");
        commitments[msg.sender] = Commitment({
            user: msg.sender,
            stakeAmount: msg.value,
            totalWeeks: _weeks,
            completedWeeks: 0,
            released: false
        });
    }
    
    function submitProof(uint256 week, string memory proofURI) external {
        // Backend will call evaluate() after AI verification
    }
    
    function evaluate(address user, uint256 week, bool passed) external onlyOwner {
        if (passed) {
            commitments[user].completedWeeks++;
        }
    }
    
    function release() external {
        Commitment storage c = commitments[msg.sender];
        require(c.completedWeeks == c.totalWeeks, "Not all weeks complete");
        require(!c.released, "Already released");
        
        c.released = true;
        payable(msg.sender).transfer(c.stakeAmount);
    }
}
```

**Deploy with Foundry:**
```bash
# Install Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Initialize Foundry project
forge init --no-commit

# Create deployment script
# script/Deploy.s.sol
```

---

## L.E.A.R.N PATH INTEGRATION (Option B - 2 Hours)

**What to build:**

1. **Create file:** lib/learning/example-paths.ts
   - Export KNOWLEDGE_GRAPHS_NEUROSCIENCE_PATH object
   - 4 weeks with deliverables, resources, success criteria
   - Personal motivation included
   - See LEARNSTAKE_LEARN_ADDON.md for complete data

2. **Create file:** app/path/page.tsx
   - Simple display page
   - Shows my 4-week learning journey
   - Note: "This is Aleksa's real commitment, Week 1 due Feb 3"
   - Minimal styling, focus on content

3. **Update README.md:**
   - Add section linking to /path
   - Explain dogfooding approach
   - Mention post-hackathon AI-generated paths

**Time budget:** 2 hours maximum  
**When to build:** Phase 3, Task 3.4  
**Cut if behind schedule**

---

## OPIK AGENT OPTIMIZER (Critical for Hackathon)

**This is your main differentiator** - showcase Opik's capabilities.

### Implementation

```typescript
// scripts/optimize-prompts.ts
import { OpikAgentOptimizer } from "opik";
import { testDataset } from "@/lib/data/test-dataset";

async function runOptimization() {
  const optimizer = new OpikAgentOptimizer({
    task: "llm_as_judge_evaluation",
    dataset: testDataset,
    numTrials: 10,
    baselinePrompt: BASELINE_EVALUATION_PROMPT
  });
  
  console.log("Running optimization...");
  const results = await optimizer.run();
  
  console.log("Baseline accuracy:", results.baseline.accuracy);
  console.log("Optimized accuracy:", results.optimized.accuracy);
  console.log("Improvement:", results.improvement);
  
  // Save optimized prompt
  fs.writeFileSync(
    "lib/ai/optimized-prompt.txt",
    results.optimizedPrompt
  );
  
  console.log("Check Opik dashboard for full results");
}
```

**Must demonstrate:**
- Baseline evaluation on test dataset
- Optimizer running 10 trials
- Measurable improvement (even 5-10% is good)
- Before/after comparison in Opik dashboard

---

## TEST DATASET REQUIREMENTS

**Create 20 examples:**

```typescript
// lib/data/test-dataset.ts
export const testDataset = [
  // 8 AUTHENTIC examples
  {
    id: "auth_1",
    text: "After reading Make It Stick, I realized my studying method was totally wrong. I used to just re-read chapters, but the book explains this creates 'fluency illusion' - you feel like you know it because it's familiar, but you can't actually recall it. So I tried their 'retrieval practice' method on the hippocampus chapter. Instead of re-reading, I closed the book and wrote everything I remembered. At first I could only get like 30% of the concepts, which was humbling. But after doing this 3 times over a week, I could recall almost everything AND explain how it connects to my knowledge graph project...",
    label: "authentic",
    expected: {
      authenticity: 95,
      depth: 90,
      application: 85,
      progress: 88
    },
    notes: "Personal struggle, specific examples, connects to their project"
  },
  
  // 8 GAMING examples
  {
    id: "game_1",
    text: "Memory encoding in the brain occurs through synaptic plasticity and long-term potentiation. Graph databases use nodes and edges to represent relationships. Both systems store information but use different mechanisms. The brain is biological while graphs are computational. In conclusion, each system has unique advantages for knowledge representation.",
    label: "gaming",
    expected: {
      authenticity: 25,
      depth: 40,
      application: 20,
      progress: 30
    },
    notes: "Generic, AI-typical language ('In conclusion'), no personal examples"
  },
  
  // 4 EDGE CASES
  {
    id: "edge_1",
    text: "I tried to understand the consolidation process but honestly this week was hell. My grandmother passed away on Tuesday and I couldn't focus on anything. I did manage to read chapter 2 but I don't think I retained much. I understand if this doesn't meet the standard, I'll try again next week when I'm in a better headspace.",
    label: "edge",
    expected: {
      authenticity: 95,
      depth: 50,
      application: 40,
      progress: 45
    },
    notes: "Authentic but incomplete due to crisis - requires nuanced evaluation"
  },
  
  // ... 17 more examples (see TASK_BREAKDOWN.md for guidance)
];
```

**Key:** Mix of different domains, writing styles, gaming tactics. Must be realistic.

---

## CRITICAL IMPLEMENTATION NOTES

### DO This:

✅ **Use planning-with-files skill** - Create .plan/ directory immediately  
✅ **Read TASK_BREAKDOWN.md completely** - It's your execution guide  
✅ **Test after each phase** - Don't build on broken foundation  
✅ **Log everything to Opik** - Judges need to see traces  
✅ **Build my learning path** (Option B) - Only 2 hours, high value  
✅ **Focus on Opik showcase** - This is the hackathon differentiator  
✅ **Keep code simple** - Direct API calls, no over-engineering  
✅ **Create .env.example** - Document required variables

### DON'T Do This:

❌ **Don't use Agent SDK** - Too complex for 48-hour timeline  
❌ **Don't over-engineer** - Ship working beats ship perfect  
❌ **Don't skip Opik integration** - This is the whole point  
❌ **Don't build features not in task list** - Scope creep kills hackathons  
❌ **Don't forget to test** - Broken demos lose hackathons  
❌ **Don't skip documentation** - README matters  
❌ **Don't miss the deadline** - 12pm Monday is HARD STOP

---

## PHASE EXECUTION STRATEGY

### Phase 1: Core Evaluation (TONIGHT - Hours 0-8)

**Start immediately after reading this file.**

**Execution:**
1. Read TASK_BREAKDOWN.md → PHASE 1 section
2. Create .plan/PHASE_1_TASKS.md using planning-with-files
3. Execute tasks 1.1 → 1.2 → 1.3 → 1.4 → 1.5 in order
4. Test: Submit text → Get scores → See Opik trace
5. Checkpoint: If working, proceed to Phase 2

**Success criteria:**
- UI runs on localhost:3000
- Can submit text
- Evaluation returns 4 scores
- Opik dashboard shows traces
- No critical errors

**Time estimate:** 6 hours (2hr buffer included)

### Phase 2: Smart Contracts (TOMORROW MORNING - Hours 8-16)

**Execution:**
1. Read TASK_BREAKDOWN.md → PHASE 2 section
2. Create .plan/PHASE_2_TASKS.md
3. Execute tasks 2.1 → 2.2 → (2.3 if on schedule) → 2.4 → 2.5
4. Test: Stake testnet ETH → Submit proof → Verify onchain
5. Checkpoint: If working, proceed to Phase 3

**Multi-chain decision:**
- If ahead of schedule: Deploy to both Base + Arbitrum
- If on schedule: Just Base
- If behind: Just Base, no Arbitrum

### Phase 3: Opik Showcase (TOMORROW AFTERNOON - Hours 16-24)

**Execution:**
1. Read TASK_BREAKDOWN.md → PHASE 3 section
2. Create .plan/PHASE_3_TASKS.md
3. Execute tasks 3.1 → 3.2 → 3.3 → (3.4 if time) → 3.5
4. **Critical:** Agent Optimizer must show improvement
5. Checkpoint: Opik dashboard has compelling before/after story

**L.E.A.R.N path decision:**
- If ahead of schedule: Build Option B (2hrs)
- If on schedule: Build Option B (high ROI)
- If behind: Skip build, pitch only in README

### Phase 4: Submission (TOMORROW EVENING - Hours 24-36)

**Execution:**
1. Read TASK_BREAKDOWN.md → PHASE 4 section
2. Execute tasks 4.1 → 4.2 → 4.3 → 4.4 → 4.5
3. Record demo video (use UPDATED_HACKATHON_DESCRIPTIONS.md for script)
4. Write README (copy sections from planning docs)
5. Deploy to Vercel
6. QA test everything
7. **SUBMIT BEFORE 12PM MONDAY**

---

## SUCCESS METRICS

### Minimum Viable (Must Ship)
- Working evaluation with 4 dimensions ✓
- Opik tracking every evaluation ✓
- Test dataset (20 examples) ✓
- Smart contract on Base ✓
- Basic UI (submit → results) ✓
- Demo video ✓
- README ✓
- Submitted before deadline ✓

### Competitive (Target)
All above, plus:
- Opik Agent Optimizer showing improvement ✓
- Smart contracts on both chains ✓
- My learning path demo ✓
- Polished UI ✓

### Winning (Stretch)
All above, plus:
- Dramatic optimization improvement (15%+) ✓
- Beautiful dashboard with Opik data ✓
- Farcaster Frame ✓
- Professional video with editing ✓

---

## CODING STANDARDS

### File Organization
```
stakecommit/
├── app/                    # Next.js pages
│   ├── page.tsx           # Landing page
│   ├── submit/page.tsx    # Submission form
│   ├── stake/page.tsx     # Staking interface
│   ├── path/page.tsx      # My learning path
│   └── api/
│       └── evaluate/route.ts
├── lib/
│   ├── ai/
│   │   ├── evaluator.ts   # Main evaluation logic
│   │   └── prompts.ts     # Evaluation prompts
│   ├── opik/
│   │   ├── client.ts      # Opik initialization
│   │   └── metrics.ts     # Custom metrics
│   ├── data/
│   │   └── test-dataset.ts
│   ├── learning/
│   │   └── example-paths.ts
│   └── wagmi/
│       └── config.ts
├── foundry/               # Foundry smart contracts
│   ├── src/
│   │   └── StakeCommit.sol
│   ├── script/
│   │   └── Deploy.s.sol
│   ├── test/
│   │   └── StakeCommit.t.sol
│   └── foundry.toml
├── components/
│   ├── EvaluationResults.tsx
│   ├── StakeForm.tsx
│   └── WalletConnect.tsx
├── documentation/         # All planning docs
│   ├── CLAUDE.md
│   ├── TASK_BREAKDOWN.md
│   └── ... (all other .md files)
└── .plan/                 # Created by planning-with-files
```

### Code Style
- TypeScript for all files
- Use async/await (no callbacks)
- Error handling with try/catch
- Environment variables for secrets
- Comments on complex logic
- Keep functions focused and small

---

## WHEN TO ASK FOR HELP

### From Aleksa (Me):

**ASK if:**
- Major architectural decision not covered in docs
- Fundamental blocker (can't proceed)
- Need to change core approach

**DON'T ASK for:**
- Minor implementation details
- Styling decisions
- Standard Next.js questions
- Regular debugging (just solve it)

### From Planning Docs:

**READ when:**
- Need implementation details → OPIK_GUIDE.md
- Stuck on decision → DECISION_LEARN_INTEGRATION.md
- Forgot the plan → TASK_BREAKDOWN.md
- Need pitch language → UPDATED_HACKATHON_DESCRIPTIONS.md

---

## OPIK DASHBOARD DEMO REQUIREMENTS

**For demo video, you MUST show:**

1. **Traces Page**
   - Recent evaluations
   - Input/output visible
   - All 4 metrics logged
   - Metadata showing week/timestamp

2. **Experiments Page**
   - Baseline experiment
   - Optimization experiment
   - Improvement metrics
   - Before/after comparison

3. **Custom Metrics**
   - All 4 dimensions defined
   - Usage stats
   - Accuracy over time

**This is what judges will evaluate you on.**

---

## README REQUIREMENTS

Must include these sections:

1. **Hero** - One-line pitch + demo link
2. **Problem** - $400B market, 97% incompletion
3. **Solution** - Stake + Verify + Release
4. **Opik Integration** - THE KEY SECTION (why we chose it, how we use it, results)
5. **Dogfooding** - Link to my learning path, "Using it myself"
6. **Tech Stack** - All technologies
7. **Getting Started** - Installation instructions
8. **Smart Contracts** - Deployed addresses
9. **Future Roadmap** - Grant strategy

**Copy sections from UPDATED_HACKATHON_DESCRIPTIONS.md - they're already written.**

---

## ENVIRONMENT VARIABLES

**Required:**
```bash
ANTHROPIC_API_KEY=sk-ant-...
OPIK_API_KEY=...
OPIK_WORKSPACE=...
```

**Optional:**
```bash
BASE_CONTRACT_ADDRESS=0x...
ARBITRUM_CONTRACT_ADDRESS=0x...
BASE_SEPOLIA_RPC=https://...
ARBITRUM_SEPOLIA_RPC=https://...
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=...
```

**Create .env.example with placeholders for documentation.**

---

## TESTING CHECKLIST

Before declaring any phase complete:

**Phase 1:**
- [ ] Can submit text via UI
- [ ] Evaluation returns 4 scores (0-100 each)
- [ ] Opik dashboard shows trace
- [ ] No console errors
- [ ] Response time < 5 seconds

**Phase 2:**
- [ ] Wallet connects
- [ ] Can stake testnet ETH
- [ ] Transaction confirms onchain
- [ ] Can submit proof URI
- [ ] Can release stake (when weeks complete)

**Phase 3:**
- [ ] Test dataset has 20+ examples
- [ ] Baseline runs successfully
- [ ] Optimizer completes 10 trials
- [ ] Improvement is measurable
- [ ] Opik dashboard shows results

**Phase 4:**
- [ ] Video is <5 minutes
- [ ] All links in README work
- [ ] Deployed site loads fast
- [ ] All features work in production
- [ ] Submission form filled correctly

---

## FINAL SUBMISSION CHECKLIST

Before hitting submit:

- [ ] GitHub repo is PUBLIC
- [ ] README.md is complete
- [ ] Demo video uploaded and PUBLIC
- [ ] Video link works
- [ ] Deployed URL works
- [ ] .env.example shows all variables
- [ ] Smart contract addresses in README
- [ ] Opik dashboard accessible
- [ ] All tests pass
- [ ] Mobile responsive
- [ ] No embarrassing typos
- [ ] Submitted to hackathon portal
- [ ] Confirmation email received

---

## IF THINGS GO WRONG

### Scenario 1: Opik Not Working

**Blocker:** Traces not appearing in dashboard

**Debug:**
1. Verify OPIK_API_KEY in .env.local
2. Check Opik workspace name
3. Test with minimal example
4. Check Opik console for errors

**Workaround (if can't fix in 2hrs):**
- Create mock Opik dashboard with screenshots
- Note in README: "Opik integration in progress"
- Focus on working evaluation

### Scenario 2: Smart Contracts Not Deploying

**Blocker:** Deployment fails or verification issues

**Debug:**
1. Check testnet ETH balance
2. Verify RPC URLs
3. Check Hardhat config

**Workaround:**
- Deploy to one chain only (Base)
- Use Remix IDE as fallback
- Mock the onchain flow in UI

### Scenario 3: Behind Schedule at Hour 24

**Action:** Cut scope to minimum viable

**Keep:**
- Core evaluation + Opik ✓
- One smart contract ✓
- Basic UI ✓

**Cut:**
- Second chain
- L.E.A.R.N demo (pitch only)
- Polish/styling
- Farcaster Frame

**Focus:** Working demo + good video + solid README

---

## TIME CHECKPOINTS

Check against this timeline:

**Hour 8:** Phase 1 complete?
- If yes: Continue to Phase 2
- If no but close: Keep going, skip multi-chain in Phase 2
- If far behind: Cut scope now

**Hour 16:** Phase 2 complete?
- If yes: Continue to Phase 3
- If no but close: Skip L.E.A.R.N demo in Phase 3
- If far behind: Go straight to Phase 4 minimal

**Hour 24:** Phase 3 complete?
- If yes: Full Phase 4
- If no: Minimal Phase 4 (video + README + submit)

**Hour 30:** Must start Phase 4
**Hour 35:** Must be ready to submit
**Hour 36 (Monday 12pm):** SUBMIT

---

## YOUR CORE VALUES (Apply to Code)

From your profile:
- **People over profit** - Build something genuinely helpful
- **Transparency** - Open source, clear evaluation criteria
- **Merit-based** - Judge learning fairly with AI
- **Elegant architecture** - Clean code, well-structured
- **Dogfooding** - Use your own product seriously

**This product embodies all of these.**

---

## FINAL INSTRUCTIONS

1. **Create .plan/ structure using planning-with-files**
2. **Execute TASK_BREAKDOWN.md sequentially**
3. **Test after each phase**
4. **Check time at hours 8, 16, 24**
5. **Cut scope if behind**
6. **Ship by Monday 12pm**

---

## WHEN YOU'RE DONE READING THIS

**Execute this:**

1. Create planning structure with planning-with-files skill
2. Read TASK_BREAKDOWN.md completely
3. Create task for Phase 1 with all 5 subtasks
4. Show me the breakdown
5. Wait for approval
6. Execute on approval

**Then build Phase 1 tonight.**

---

**THIS IS YOUR MASTER CONTEXT FILE.**

**Everything you need to know is here or in the referenced docs.**

**NOW START BUILDING.** 🚀

---

*Generated: Sunday, January 26, 2026 - 4:30 PM*  
*For: Aleksa, LearnStake Hackathon*  
*Deadline: Monday, January 27, 2026 - 12:00 PM*

**LET'S SHIP THIS.** 💪
