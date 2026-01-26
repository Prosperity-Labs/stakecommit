# StakeCommit Hackathon: Key Updates & Changes

**IMPORTANT CHANGES from original planning:**

1. ✅ **Renamed:** LearnStake → StakeCommit
2. ✅ **Smart Contracts:** Hardhat → Foundry
3. ✅ **UI Priority:** Build and polish locally FIRST, Farcaster later
4. ✅ **File Location:** All docs go in `/documentation` folder

---

## 1. PROJECT REBRAND

### New Names
- **Project:** StakeCommit (was: LearnStake)
- **Tagline:** "Commit to Learn. Stake to Prove. Build to Master."
- **Contract:** StakeCommit.sol (was: LearningStake.sol)
- **Repository:** stakecommit (was: learnstake-hackathon)

### Update All References
```bash
# When starting, create:
mkdir ~/stakecommit
cd ~/stakecommit

# NOT learnstake-hackathon
```

### Project Commands
```bash
# Create Next.js app
npx create-next-app@latest stakecommit --typescript --tailwind --app

# Initialize Foundry
cd stakecommit
forge init --force --no-commit
```

---

## 2. FOUNDRY INSTEAD OF HARDHAT

### Why Foundry
- ✅ Faster compilation
- ✅ Better testing (Solidity tests)
- ✅ Modern tooling
- ✅ Gas optimization built-in

### Installation
```bash
# Install Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Verify installation
forge --version
cast --version
```

### Project Structure
```
stakecommit/
├── foundry/
│   ├── src/
│   │   └── StakeCommit.sol        # Main contract
│   ├── test/
│   │   └── StakeCommit.t.sol      # Foundry tests
│   ├── script/
│   │   ├── Deploy.s.sol           # Deployment script
│   │   └── DeployBase.s.sol       # Base Sepolia
│   │   └── DeployArbitrum.s.sol   # Arbitrum Sepolia (if time)
│   └── foundry.toml               # Configuration
```

### Smart Contract
```solidity
// foundry/src/StakeCommit.sol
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
    
    event Staked(address indexed user, uint256 amount, uint256 weeks);
    event ProofSubmitted(address indexed user, uint256 week, string proofURI);
    event WeekEvaluated(address indexed user, uint256 week, bool passed);
    event StakeReleased(address indexed user, uint256 amount);
    
    constructor() {
        owner = msg.sender;
    }
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    function stake(uint256 _weeks) external payable {
        require(msg.value > 0, "Must stake ETH");
        require(commitments[msg.sender].stakeAmount == 0, "Already staked");
        
        commitments[msg.sender] = Commitment({
            user: msg.sender,
            stakeAmount: msg.value,
            totalWeeks: _weeks,
            completedWeeks: 0,
            released: false
        });
        
        emit Staked(msg.sender, msg.value, _weeks);
    }
    
    function submitProof(uint256 week, string memory proofURI) external {
        require(commitments[msg.sender].stakeAmount > 0, "No commitment");
        emit ProofSubmitted(msg.sender, week, proofURI);
    }
    
    function evaluate(address user, uint256 week, bool passed) external onlyOwner {
        require(commitments[user].stakeAmount > 0, "No commitment");
        
        if (passed) {
            commitments[user].completedWeeks++;
        }
        
        emit WeekEvaluated(user, week, passed);
    }
    
    function release() external {
        Commitment storage c = commitments[msg.sender];
        require(c.completedWeeks == c.totalWeeks, "Not all weeks complete");
        require(!c.released, "Already released");
        
        c.released = true;
        payable(msg.sender).transfer(c.stakeAmount);
        
        emit StakeReleased(msg.sender, c.stakeAmount);
    }
    
    function getCommitment(address user) external view returns (Commitment memory) {
        return commitments[user];
    }
}
```

### Deployment Script
```solidity
// foundry/script/DeployBase.s.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/StakeCommit.sol";

contract DeployBase is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);
        
        StakeCommit stakeCommit = new StakeCommit();
        console.log("StakeCommit deployed to:", address(stakeCommit));
        
        vm.stopBroadcast();
    }
}
```

### Test File
```solidity
// foundry/test/StakeCommit.t.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../src/StakeCommit.sol";

contract StakeCommitTest is Test {
    StakeCommit public stakeCommit;
    address public user = address(0x1);
    
    function setUp() public {
        stakeCommit = new StakeCommit();
        vm.deal(user, 1 ether);
    }
    
    function testStake() public {
        vm.prank(user);
        stakeCommit.stake{value: 0.05 ether}(4);
        
        (address storedUser, uint256 amount, uint256 weeks,,) = 
            stakeCommit.commitments(user);
        
        assertEq(storedUser, user);
        assertEq(amount, 0.05 ether);
        assertEq(weeks, 4);
    }
    
    function testEvaluate() public {
        vm.prank(user);
        stakeCommit.stake{value: 0.05 ether}(4);
        
        stakeCommit.evaluate(user, 1, true);
        
        (,, uint256 completed,) = stakeCommit.commitments(user);
        assertEq(completed, 1);
    }
    
    function testRelease() public {
        vm.prank(user);
        stakeCommit.stake{value: 0.05 ether}(4);
        
        // Complete all weeks
        for (uint i = 0; i < 4; i++) {
            stakeCommit.evaluate(user, i+1, true);
        }
        
        uint256 balanceBefore = user.balance;
        vm.prank(user);
        stakeCommit.release();
        uint256 balanceAfter = user.balance;
        
        assertEq(balanceAfter - balanceBefore, 0.05 ether);
    }
}
```

### Foundry Configuration
```toml
# foundry/foundry.toml
[profile.default]
src = "src"
out = "out"
libs = ["lib"]
solc_version = "0.8.20"

[rpc_endpoints]
base_sepolia = "${BASE_SEPOLIA_RPC}"
arbitrum_sepolia = "${ARBITRUM_SEPOLIA_RPC}"

[etherscan]
base_sepolia = { key = "${BASESCAN_API_KEY}" }
arbitrum_sepolia = { key = "${ARBISCAN_API_KEY}" }
```

### Deployment Commands
```bash
# Run tests
cd foundry
forge test

# Deploy to Base Sepolia
forge script script/DeployBase.s.sol:DeployBase \
  --rpc-url $BASE_SEPOLIA_RPC \
  --broadcast \
  --verify

# Deploy to Arbitrum Sepolia (if time)
forge script script/DeployArbitrum.s.sol:DeployArbitrum \
  --rpc-url $ARBITRUM_SEPOLIA_RPC \
  --broadcast \
  --verify
```

### Environment Variables for Foundry
```bash
# .env
PRIVATE_KEY=0x...
BASE_SEPOLIA_RPC=https://sepolia.base.org
ARBITRUM_SEPOLIA_RPC=https://sepolia-rollup.arbitrum.io/rpc
BASESCAN_API_KEY=...
ARBISCAN_API_KEY=...
```

---

## 3. LOCAL UI FIRST (NEW PRIORITY)

### Phase 1.5: UI Polish (2 hours)

**After core evaluation works, BEFORE moving to Phase 2:**

```bash
GOAL: Make the local UI beautiful and functional

TASKS:
1. Landing Page (30min)
   - Clear hero section
   - Value proposition
   - Call to action
   - Professional design

2. Submission Form (30min)
   - Intuitive layout
   - Helpful placeholder text
   - Real-time validation
   - Character count
   - Submit button with loading state

3. Results Display (30min)
   - Beautiful score visualization
   - Progress bars for each dimension
   - Reasoning displayed clearly
   - Link to Opik trace
   - Share/download options

4. Error Handling (15min)
   - User-friendly error messages
   - Retry mechanisms
   - Loading states
   - Empty states

5. Mobile Responsive (15min)
   - Test on mobile viewport
   - Adjust layout for small screens
   - Touch-friendly interactions
```

### Testing Checklist (Local)

**Before moving to Phase 2, verify:**
- [ ] UI looks professional (not prototype)
- [ ] All buttons work
- [ ] Forms validate properly
- [ ] Loading states show during API calls
- [ ] Errors display helpfully
- [ ] Mobile viewport works
- [ ] No console errors
- [ ] Fast page loads
- [ ] Smooth animations
- [ ] Accessible (keyboard navigation)

### Farcaster: Post-Hackathon Only

**DO NOT build Farcaster during hackathon unless:**
- ✅ All 4 core phases complete
- ✅ 6+ hours before deadline
- ✅ Local UI is perfect
- ✅ Everything tested

**If you must add Farcaster (very end):**
```typescript
// app/frames/route.tsx
// Minimal frame showing progress
// 30 minutes maximum
```

**Remember:** Judges see your deployed site, not Farcaster.  
**Priority:** Make the web UI excellent first.

---

## 4. DOCUMENTATION FOLDER STRUCTURE

### Repository Layout
```
stakecommit/
├── app/                    # Next.js frontend
├── lib/                    # Utilities
├── components/             # React components
├── foundry/                # Smart contracts
│   ├── src/
│   ├── test/
│   └── script/
├── documentation/          # ALL PLANNING DOCS GO HERE
│   ├── CLAUDE.md
│   ├── TASK_BREAKDOWN.md
│   ├── KICKSTART.md
│   ├── OPIK_GUIDE.md
│   ├── LEARNSTAKE_BRIEF.md
│   ├── DECISION_LEARN_INTEGRATION.md
│   ├── ALEKSA_LEARNING_PATH.md
│   ├── UPDATED_HACKATHON_DESCRIPTIONS.md
│   ├── FINAL_ACTION_PLAN.md
│   ├── BLOG_POST.md
│   ├── CLAUDE_CODE_SETUP_GUIDE.md
│   ├── LEARNSTAKE_CHECKLIST.md
│   ├── START_HERE.md
│   ├── diagrams/
│   │   ├── learnstake-diagrams.html
│   │   ├── learnstake-task-tree.mmd
│   │   ├── learnstake-build-flow.mmd
│   │   └── learnstake-loop-simple.mmd
│   └── UPDATES.md         # This file
├── public/                 # Static assets
├── .plan/                  # Created by Claude Code
└── README.md              # Main project README
```

### Setup Commands (Updated)
```bash
# 1. Create project
mkdir ~/stakecommit
cd ~/stakecommit

# 2. Create documentation folder
mkdir documentation
mkdir documentation/diagrams

# 3. Copy all downloaded files
cp ~/Downloads/CLAUDE.md documentation/
cp ~/Downloads/TASK_BREAKDOWN.md documentation/
cp ~/Downloads/KICKSTART.md documentation/
cp ~/Downloads/*.md documentation/
cp ~/Downloads/*.html documentation/diagrams/
cp ~/Downloads/*.mmd documentation/diagrams/

# 4. Verify
ls -la documentation/
ls -la documentation/diagrams/
```

---

## 5. UPDATED TASK BREAKDOWN

### Phase 1: Core Evaluation (6 hours)
1.1 Project Setup (30min)  
1.2 Claude API (1hr)  
1.3 Opik Config (1.5hrs)  
1.4 Test Dataset (1hr)  
1.5 UI **Submission + Results** (2hrs) **← ENHANCED**

### Phase 1.5: UI Polish (2 hours) **← NEW**
1.6 Landing Page (30min)  
1.7 Form UX (30min)  
1.8 Results Display (30min)  
1.9 Mobile Responsive (30min)  

### Phase 2: Smart Contracts (6 hours) **← UPDATED FOR FOUNDRY**
2.1 Foundry Setup (30min) **← CHANGED**  
2.2 StakeCommit.sol (1.5hrs) **← CHANGED**  
2.3 Write Tests (1hr) **← NEW**  
2.4 Deploy Base Sepolia (1hr)  
2.5 Deploy Arbitrum (1hr - optional)  
2.6 Wagmi Integration (1hr)

### Phase 3: Opik Showcase (6 hours)
3.1 Expand Dataset (1hr)  
3.2 Baseline Run (1hr)  
3.3 Agent Optimizer (3hrs)  
3.4 My Learning Path (2hrs - if time)  
3.5 Dashboard (1hr)

### Phase 4: Submission (8 hours)
4.1 Demo Video (2hrs)  
4.2 README (2hrs)  
4.3 Deploy Vercel (1hr)  
4.4 QA Testing (2hrs)  
4.5 Submit (1hr)

**Total: 28 hours (8 hour buffer for 36 hour timeline)**

---

## 6. UPDATED ENVIRONMENT VARIABLES

```bash
# .env.local (Next.js)
ANTHROPIC_API_KEY=sk-ant-...
OPIK_API_KEY=...
OPIK_WORKSPACE=...

# For Wagmi
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=...
NEXT_PUBLIC_BASE_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_ARBITRUM_CONTRACT_ADDRESS=0x...

# foundry/.env (Foundry)
PRIVATE_KEY=0x...
BASE_SEPOLIA_RPC=https://sepolia.base.org
ARBITRUM_SEPOLIA_RPC=https://sepolia-rollup.arbitrum.io/rpc
BASESCAN_API_KEY=...
ARBISCAN_API_KEY=...
```

---

## 7. UPDATED KICKSTART COMMANDS

```bash
# Step 1: Create project
mkdir ~/stakecommit
cd ~/stakecommit

# Step 2: Create documentation folder
mkdir documentation documentation/diagrams

# Step 3: Copy files
cp ~/Downloads/*.md documentation/
cp ~/Downloads/*.html documentation/diagrams/
cp ~/Downloads/*.mmd documentation/diagrams/

# Step 4: Install Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Step 5: Install Claude Code skills
claude-code skill add planning-with-files
claude-code skill add claude-code-guide

# Step 6: Start Claude Code
claude-code

# Step 7: Initial prompt
Read documentation/CLAUDE.md first - it contains all project context.

Then execute Phase 1 using planning-with-files to track progress.

Show me the task breakdown before starting.
```

---

## 8. KEY REMINDERS

### DO This:
✅ **Name everything StakeCommit** (not LearnStake)  
✅ **Use Foundry** (not Hardhat)  
✅ **Polish local UI first** (before Farcaster)  
✅ **Put docs in /documentation** folder  
✅ **Test contracts with Foundry tests**  
✅ **Make UI mobile-responsive**

### DON'T Do This:
❌ Don't use old "LearnStake" branding  
❌ Don't install Hardhat  
❌ Don't build Farcaster during hackathon  
❌ Don't skip UI polish phase  
❌ Don't forget Foundry tests  
❌ Don't leave docs in root folder

---

## 9. DEMO SCRIPT UPDATES

### Tagline Change
**Old:** "LearnStake: Proven Learning, Onchain"  
**New:** "StakeCommit: Commit to Learn. Stake to Prove. Build to Master."

### Introduction (30 seconds)
"I built StakeCommit this weekend. It's an AI-verified learning platform where you stake crypto on your commitment to learn. I'm so confident in this system, I immediately used it on myself - staked 0.05 ETH on learning knowledge graphs and cognitive neuroscience over 4 weeks."

### Show Local UI First
- Beautiful landing page
- Intuitive submission form
- Results display with 4 dimensions
- Opik trace link
- **THEN** show smart contracts

---

## 10. README UPDATES

```markdown
# StakeCommit

**Commit to Learn. Stake to Prove. Build to Master.**

Turn learning commitments into verified achievements with AI evaluation and financial stakes.

## Built With

- **Frontend:** Next.js 14, TypeScript, Tailwind CSS
- **AI:** Claude Opus 4.5
- **Observability:** Opik
- **Smart Contracts:** Solidity + Foundry
- **Blockchain:** Base Sepolia, Arbitrum Sepolia
- **Wallet:** Wagmi + Viem

## Quick Start

\`\`\`bash
# Install dependencies
npm install

# Install Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Setup environment
cp .env.example .env.local
# Add your API keys

# Run frontend
npm run dev

# Test contracts
cd foundry && forge test

# Deploy contracts
forge script script/DeployBase.s.sol --broadcast
\`\`\`

## Documentation

All planning documents are in `/documentation`:
- Technical specs
- Implementation guides
- Decision frameworks
- Diagrams

[Rest of README...]
```

---

## SUMMARY OF CHANGES

| What | Old | New |
|------|-----|-----|
| **Name** | LearnStake | StakeCommit |
| **Tagline** | "Proven Learning, Onchain" | "Commit to Learn. Stake to Prove. Build to Master." |
| **Contracts** | Hardhat | Foundry |
| **UI Priority** | Basic → Farcaster | Polished Local → (Maybe Farcaster) |
| **Docs Location** | Root folder | /documentation folder |
| **Contract Name** | LearningStake.sol | StakeCommit.sol |
| **Phase 1.5** | Didn't exist | UI Polish (2hrs) |
| **Phase 2.1** | Hardhat setup | Foundry setup |
| **Phase 2.3** | (no tests) | Foundry tests required |

---

**READ THIS FILE BEFORE STARTING THE BUILD!**

All other planning docs are still valid, just apply these updates.

🚀
