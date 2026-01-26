# LearnStake - Project Brief for Claude Code

## Executive Summary

**Product**: LearnStake - AI-verified learning commitments with onchain stakes
**Tagline**: "Provable learning for the onchain economy"
**Timeline**: 48-hour build for Anthropic/Opik hackathon (Due: Monday Jan 27, 2026)
**Goal**: Win hackathon + position for Base/Arbitrum grants

## The Problem

- $400B online education market with 3-15% course completion rates
- People buy courses they never finish
- No accountability = no results
- Tutorial hell vs actual learning

## The Solution

LearnStake uses AI + blockchain to verify genuine learning:

1. **Stake**: User commits ETH/tokens to learning goal (e.g., "Learn Rust in 4 weeks")
2. **Prove**: Each week, submit project code + explanation of concepts
3. **Verify**: Claude AI evaluates depth of understanding (not just tutorial regurgitation)
4. **Optimize**: Opik continuously improves evaluation accuracy
5. **Release**: Stake returned if genuine learning detected, forfeited if gaming

## Core Innovation

**Opik Agent Optimizer** learns what constitutes "genuine learning" vs "gaming the system":
- Tracks evaluation quality over time
- Automatically optimizes prompts for better detection
- Multi-dimensional scoring (Authenticity, Depth, Application, Progress)

## Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **Wagmi + Viem** for multi-chain support
- **Farcaster Frames SDK** for social proof layer

### Smart Contracts
- **Solidity** contracts deployed to:
  - Base Sepolia (for Base grants)
  - Arbitrum Sepolia (for Arbitrum/EDU Chain hackathon)
- **Simple escrow pattern**: stake → evaluate → release/forfeit

### AI/Evaluation Layer
- **Claude Opus 4.5** for evaluation
- **Opik** for:
  - Tracing every evaluation
  - Custom metrics (4 dimensions)
  - Agent Optimizer for prompt tuning
  - Production monitoring

### Chain Abstraction
```typescript
interface ChainAdapter {
  stake(amount: bigint): Promise<TxHash>;
  submitProof(uri: string): Promise<TxHash>;
  release(): Promise<TxHash>;
}
```

## Project Structure

```
learnstake/
├── app/                          # Next.js app
│   ├── api/
│   │   ├── evaluate/route.ts     # Claude evaluation endpoint
│   │   ├── optimize/route.ts     # Opik optimizer endpoint
│   │   ├── stake/route.ts        # Chain interaction
│   │   └── frame/route.ts        # Farcaster frame
│   ├── dashboard/page.tsx        # Opik metrics visualization
│   ├── submit/page.tsx           # Submit learning proof
│   └── stake/page.tsx            # Create commitment
├── contracts/
│   ├── LearningStake.sol         # Main escrow contract
│   ├── test/                     # Foundry tests
│   └── script/Deploy.s.sol       # Deployment scripts
├── lib/
│   ├── ai/
│   │   ├── claude.ts             # Claude API client
│   │   └── prompts.ts            # Evaluation prompts
│   ├── opik/
│   │   ├── client.ts             # Opik configuration
│   │   ├── metrics.ts            # Custom metrics (4 dimensions)
│   │   └── datasets.ts           # Test data
│   ├── chain/
│   │   ├── adapters/             # Chain-specific implementations
│   │   └── abi.ts                # Contract ABIs
│   └── farcaster/
│       └── frames.ts             # Frame generation
└── public/
    └── frames/                   # Frame assets
```

## 48-Hour Build Plan

### Phase 1: Core Evaluation (Hours 0-8) - TONIGHT
**Goal**: AI evaluation + Opik integration working (no blockchain yet)

1. **Setup** (30min)
   - Next.js project init
   - Install deps: `@anthropic-ai/sdk`, `opik`, `wagmi`, `@farcaster/frame-sdk`
   - Configure env vars

2. **Evaluation Engine** (4h)
   - Claude API integration with structured outputs
   - 4-metric scoring:
     - **Authenticity** (0-100): Gaming vs genuine
     - **Depth** (0-100): Surface vs deep understanding  
     - **Application** (0-100): Theory vs built something
     - **Progress** (0-100): Repeating vs advancing
   
3. **Opik Integration** (3h)
   - Client setup (cloud version)
   - Custom metrics for each dimension
   - Tracing with `@track` decorator
   - Initial test dataset (10 examples: good/bad/edge cases)

4. **Simple UI** (1h)
   - Submission form
   - Results display

**Deliverable**: Submit text → Claude evaluates → Opik tracks → see scores

### Phase 2: Multi-Chain Contracts (Hours 8-16) - SUNDAY MORNING
**Goal**: Same contract on Base + Arbitrum

1. **LearningStake.sol** (4h)
   ```solidity
   contract LearningStake {
       struct Commitment {
           address learner;
           uint256 stake;
           string learningGoal;
           uint8 weeksCommitted;
           uint8 weeksCompleted;
           bool active;
       }
       
       function createCommitment(string goal, uint8 weeks) payable
       function submitProof(uint256 commitmentId, string proofURI)
       function evaluateAndRelease(uint256 id, uint8 score) onlyOracle
       function forfeit(uint256 commitmentId) onlyOracle
   }
   ```

2. **Deploy Multi-Chain** (2h)
   - Foundry setup
   - Deploy to Base Sepolia
   - Deploy to Arbitrum Sepolia
   - Verify contracts

3. **Frontend Integration** (2h)
   - Wagmi config for multi-chain
   - Stake flow UI
   - Transaction handling

**Deliverable**: Stake ETH → Submit proof → Evaluate → Release

### Phase 3: Opik Showcase (Hours 16-24) - SUNDAY AFTERNOON  
**Goal**: Demonstrate optimization loop (hackathon differentiator)

1. **Agent Optimizer Demo** (4h)
   - Create regression test dataset (20 examples)
   - Run baseline evaluation
   - Use `MetaPromptOptimizer` on Authenticity metric
   - Document improvement (e.g., "75% → 87% detection accuracy")

2. **Farcaster Frame** (3h)
   - Basic frame showing learning progress
   - Share commitment publicly
   - "Join me" CTA button

3. **Dashboard** (1h)
   - Opik experiments comparison
   - Metrics visualization
   - Multi-chain status

**Deliverable**: Proof that AI learns to evaluate better over time

### Phase 4: Submission Prep (Hours 24-36) - MONDAY
**Goal**: Polished hackathon submission

1. **Demo Video** (3h)
   - 5-minute walkthrough
   - Focus on Opik usage:
     - Multi-metric evaluation
     - Optimization loop
     - Quality improvements
   
2. **Documentation** (2h)
   - README with setup instructions
   - Architecture diagram
   - Opik integration highlights

3. **Submit** (1h)
   - Anthropic hackathon form
   - All required materials

## Evaluation Metrics (The Core Innovation)

### 1. Authenticity Score
**Detects**: Gaming vs genuine effort
**Looks for**:
- Generic AI-generated text patterns
- Copy-paste from tutorials
- Lack of personal insights
- Overly formal language

### 2. Depth Score  
**Detects**: Surface-level vs deep understanding
**Looks for**:
- Ability to explain "why" not just "what"
- Connection between concepts
- Troubleshooting real problems encountered
- Going beyond tutorial scope

### 3. Application Score
**Detects**: Theory vs actually building
**Looks for**:
- Working code/project submitted
- Real-world use case
- Custom modifications beyond examples
- Integration of multiple concepts

### 4. Progress Score
**Detects**: Stuck vs advancing
**Looks for**:
- Week-over-week skill growth
- Tackling harder challenges
- Building on previous work
- Not repeating same patterns

## Opik Integration Strategy

### Tracing
```python
from opik import track

@track
def evaluate_learning_proof(proof_text: str, code_url: str):
    # Claude evaluation
    result = client.messages.create(...)
    return {
        "authenticity": score1,
        "depth": score2,
        "application": score3,
        "progress": score4
    }
```

### Custom Metrics
```python
from opik.evaluation.metrics import BaseMetric

class AuthenticityMetric(BaseMetric):
    def score(self, output, context):
        # LLM-as-judge for authenticity
        # Returns 0-100 score + reasoning
```

### Optimization Loop
```python
from opik_optimizer import MetaPromptOptimizer

optimizer = MetaPromptOptimizer(
    model="claude-opus-4-5-20251101"
)

result = optimizer.optimize_prompt(
    dataset=test_dataset,
    metric=authenticity_metric,
    prompt=initial_prompt,
    max_trials=10
)

# Shows: Baseline 75% → Optimized 87%
```

## Grant Strategy (Post-Hackathon)

### Week 2: Deploy + Gather Traction
- Base mainnet deployment
- Farcaster presence
- 10-20 beta testers (dogfood it ourselves)
- Post learning journey publicly

### Week 3-4: Base Builder Grant
- Nominate via form
- Show live usage
- Emphasize: bringing learners onchain

### Week 5: Arbitrum/EDU Chain Hackathon
- Submit to Arbitrum X EDU Chain (deadline Feb 12)
- Emphasize: education-focused L3 integration

### Month 2-3: Ecosystem Grants
- Base Ecosystem Fund (early-stage investment)
- OP Retro Funding (public goods angle)
- Arbitrum grants (if hackathon winner)

## Key Differentiators

### For Anthropic/Opik Hackathon
1. **Novel LLM usage**: Not chatbot, actual quality judgment
2. **Agentic debugging**: Catches gaming, shallow work, edge cases
3. **Optimization showcase**: AI improves AI evaluation over time
4. **Production-ready**: Real Opik dashboards, experiments, metrics

### For Base Grants  
1. **Consumer-facing**: Non-crypto natives can use it
2. **User retention**: Multi-week commitments keep users onchain
3. **Social layer**: Farcaster frames drive network effects
4. **Skilled builders**: Creates developers who stay in Base ecosystem

### For Arbitrum/EDU Chain
1. **Education focus**: Perfect fit for EDU Chain's mission
2. **Learn Own Earn**: Aligns with their stated model
3. **Onchain credentials**: Reputation NFTs for learners
4. **Arbitrum L3**: Specifically built for EDU Chain

## Critical Success Factors

### For Hackathon Win
- ✅ Working Opik optimization loop (before/after comparison)
- ✅ Multiple custom metrics (show sophistication)
- ✅ Real test dataset (not toy examples)
- ✅ Production dashboards (judges love visual proof)
- ✅ Clear value prop (solves $400B problem)

### For Post-Hackathon Traction
- ✅ Actually use it ourselves (dogfooding)
- ✅ Public building (Farcaster posts)
- ✅ Real user data (not just demos)
- ✅ Multi-chain deployment (shows seriousness)

## Environment Variables Needed

```bash
# Anthropic
ANTHROPIC_API_KEY=

# Opik (sign up at comet.com/opik)
OPIK_API_KEY=
OPIK_WORKSPACE=learnstake

# Chain RPCs
BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
ARBITRUM_SEPOLIA_RPC_URL=https://sepolia.arbitrum.io/rpc
NEXT_PUBLIC_CHAIN_ID=84532  # Base Sepolia

# Farcaster (optional for MVP)
FARCASTER_API_KEY=

# Deployment
DEPLOYER_PRIVATE_KEY=  # Never commit!
```

## Dependencies to Install

```json
{
  "dependencies": {
    "@anthropic-ai/sdk": "^0.30.0",
    "opik": "latest",
    "wagmi": "^2.0.0",
    "viem": "^2.0.0",
    "@rainbow-me/rainbowkit": "^2.0.0",
    "@farcaster/frame-sdk": "latest",
    "next": "14.2.0",
    "react": "^18.3.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "typescript": "^5",
    "tailwindcss": "^3.4.0"
  }
}
```

## Smart Contract Dependencies (Foundry)

```bash
forge install OpenZeppelin/openzeppelin-contracts
```

## Opik Account Setup

1. Go to https://www.comet.com/signup
2. Create free account
3. Navigate to Opik section
4. Get API key from settings
5. Create workspace: "learnstake"

## First Task for Claude Code

**Immediate Action**: Scaffold the entire project structure with:
1. Next.js 14 initialized
2. All directories created
3. Basic Claude evaluation endpoint
4. Opik client configured
5. Simple LearningStake.sol contract

**Command to Claude Code**:
"Using this brief, scaffold the LearnStake project following the exact structure outlined. Start with Phase 1 components."

## Success Metrics

### For Hackathon (Due Monday 12pm)
- [ ] Working evaluation with 4 metrics
- [ ] Opik tracking every evaluation
- [ ] Optimization loop showing improvement
- [ ] Test dataset with 20+ examples
- [ ] Dashboard visualizing results
- [ ] 5-min demo video
- [ ] Submitted before deadline

### For Grant Applications (Week 2+)
- [ ] Base mainnet deployment
- [ ] 10+ real users
- [ ] Farcaster presence established  
- [ ] Usage metrics documented
- [ ] Public building narrative

## Risk Mitigation

### Technical Risks
- **Opik complexity**: Start with basic tracing, add optimization later
- **Chain integration**: Use testnet, mock stakes if needed
- **Time pressure**: Cut Farcaster if behind schedule

### Scope Risks  
- **Feature creep**: NO new features until core works
- **Perfectionism**: Ship working > ship perfect
- **Rabbit holes**: 2-hour rule - if stuck, ask for help

## Final Notes

**This is buildable in 48 hours** because:
1. Clear scope (one use case: learning)
2. Proven tech stack (all tools we know)
3. Simple contracts (just escrow)
4. AI does heavy lifting (evaluation)

**The secret weapon**: Opik optimization proves the concept gets BETTER over time. That's the magic judges want to see.

**Remember**: Every weekend should be a product. This is product #1 of many.

Let's ship this. 🚀
