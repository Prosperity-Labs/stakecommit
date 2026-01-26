# StakeCommit Hackathon: Kickstart Guide

**Your mission:** Ship StakeCommit by Monday 12pm.  
**Your tool:** Claude Code + these planning docs.  
**Your time:** ~36 hours of actual work.

---

## **Step 1: Setup Your Workspace (2 minutes)**

Open your terminal and run:

```bash
# Create project directory
mkdir ~/stakecommit
cd ~/stakecommit

# Verify you're in the right place
pwd
# Should show: /home/[you]/stakecommit
```

---

## **Step 2: Create Documentation Folder (1 minute)**

```bash
# Create documentation structure
mkdir documentation
mkdir documentation/diagrams

# Verify
ls -la
# Should see: documentation/
```

---

## **Step 3: Copy All Planning Files (1 minute)**

```bash
# Copy all downloaded .md files to documentation/
cp ~/Downloads/UPDATES.md documentation/
cp ~/Downloads/CLAUDE.md documentation/
cp ~/Downloads/TASK_BREAKDOWN.md documentation/
cp ~/Downloads/KICKSTART.md documentation/
cp ~/Downloads/OPIK_GUIDE.md documentation/
cp ~/Downloads/*.md documentation/

# Copy diagrams
cp ~/Downloads/*.html documentation/diagrams/
cp ~/Downloads/*.mmd documentation/diagrams/

# Verify files are here
ls -1 documentation/*.md
ls -1 documentation/diagrams/*
```

**Important:** Read UPDATES.md first - it has critical changes (Foundry, UI priority, etc.)

---

## **Step 4: Install Foundry (2 minutes)**

```bash
# Install Foundry (for smart contracts)
curl -L https://foundry.paradigm.xyz | bash

# Run foundryup to install forge, cast, anvil
foundryup

# Verify installation
forge --version
# Should show: forge 0.2.0 or similar
```

**What is Foundry?**
- Modern Solidity development framework
- Faster than Hardhat
- Better testing
- Used for smart contracts in Phase 2

---

## **Step 5: Install Claude Code Skills (1 minute)**

```bash
# Install the 2 essential skills
claude-code skill add planning-with-files
claude-code skill add claude-code-guide

# Verify installation
claude-code skill list
# Should show both skills installed
```

**What these do:**
- **planning-with-files:** Creates .plan/ directory to track your progress
- **claude-code-guide:** Teaches you Claude Code commands

---

## **Step 5: Install Claude Code Skills (1 minute)**

```bash
# Install the 2 essential skills
claude-code skill add planning-with-files
claude-code skill add claude-code-guide

# Verify installation
claude-code skill list
# Should show both skills installed
```

**What these do:**
- **planning-with-files:** Creates .plan/ directory to track your progress
- **claude-code-guide:** Teaches you Claude Code commands

---

## **Step 6: Create Environment Variables File (1 minute)**

```bash
# Create .env.local for API keys
cat > .env.local << 'EOF'
# Anthropic API Key
ANTHROPIC_API_KEY=your_key_here

# Opik Configuration
OPIK_API_KEY=your_opik_key_here
OPIK_WORKSPACE=your_workspace

# Smart Contract Addresses (will be filled during build)
BASE_CONTRACT_ADDRESS=
ARBITRUM_CONTRACT_ADDRESS=

# Chain RPC URLs (optional - uses public by default)
BASE_SEPOLIA_RPC=
ARBITRUM_SEPOLIA_RPC=
EOF

# Open file and add your actual API keys
nano .env.local
# Or use your preferred editor
```

**Get your keys:**
- **Anthropic:** https://console.anthropic.com/settings/keys
- **Opik:** https://www.comet.com/opik (sign up free)

---

## **Step 7: Start Claude Code (30 seconds)**

```bash
# Make sure you're in the project directory
cd ~/stakecommit

# Start Claude Code
claude-code
```

You'll see:
```
Claude Code initialized
Type /help for commands
>
```

---

## **Step 8: Give Claude Code Its Instructions (Copy-Paste This)**

**When Claude Code prompt appears, paste this EXACTLY:**

```
Read documentation/CLAUDE.md first - it contains all project context.

IMPORTANT: Also read documentation/UPDATES.md - it has critical changes:
- Project renamed to StakeCommit
- Using Foundry (not Hardhat)  
- UI polish is priority before Farcaster
- Files organized in /documentation folder

Then execute Phase 1 using planning-with-files to track progress.

Show me the task breakdown before starting.
```

---

## **Step 9: Review and Approve (1 minute)**

Claude Code will respond with something like:

```
✓ Read documentation/CLAUDE.md
✓ Read documentation/UPDATES.md
✓ Understood project: StakeCommit hackathon
✓ Created .plan/ directory
✓ Ready to execute Phase 1 (Core Evaluation)

PHASE 1 TASKS (8 hours):
1. Project Setup (30min)
2. Claude API Integration (1hr)
3. Opik Configuration (1.5hrs)
4. Test Dataset (1hr)
5. Submission UI (2hrs)
6. UI Polish (2hrs) ← NEW

Execute all tasks? (y/n)
```

**You type:** `y`

**Then sit back and watch it work.**

---

## **Step 10: Monitor Progress**

### **Watch the Terminal**
Claude Code will show:
```
✓ Task 1.1 complete: Project created
→ Task 1.2 starting: Claude API integration
```

### **Check Planning Files**
```bash
# In another terminal window
cd ~/stakecommit
cat .plan/PHASE_1_TASKS.md

# You'll see:
- [x] Task 1.1: Project Setup
- [ ] Task 1.2: Claude API
- [ ] Task 1.3: Opik Config
...
```

### **Test As You Go**

After Task 1.5 (UI) completes:
```bash
# Claude Code will tell you:
"Phase 1 complete. Test it:
cd stakecommit && npm run dev
Then visit http://localhost:3000"

# Do this!
# Make sure it works before moving to Phase 2
```

---

## **Step 11: Checkpoints (Every 8 Hours)**

### **Hour 8 Checkpoint (Phase 1 → Phase 2)**

```bash
# Ask Claude Code:
"Show me Phase 1 status from .plan/COMPLETED.md"

# Should show:
✓ All 5 tasks complete
✓ Working evaluation
✓ Opik tracking
✓ Basic UI

# If everything works:
"Proceed to Phase 2"

# If behind schedule:
"We're behind. Cut scope per TASK_BREAKDOWN.md Decision 4"
```

### **Hour 16 Checkpoint (Phase 2 → Phase 3)**
Same process - check progress, decide to continue or cut scope.

### **Hour 24 Checkpoint (Phase 3 → Phase 4)**
Same process - final check before submission phase.

---

## **Step 11: Checkpoints (Every 8 Hours)**

### **Hour 8 Checkpoint (Phase 1 → Phase 2)**

```bash
# Ask Claude Code:
"Show me Phase 1 status from .plan/COMPLETED.md"

# Should show:
✓ All 6 tasks complete (including UI polish!)
✓ Working evaluation
✓ Opik tracking
✓ Beautiful local UI

# If everything works:
"Proceed to Phase 2"

# If behind schedule:
"We're behind. Cut scope per documentation/TASK_BREAKDOWN.md Decision 4"
```

### **Hour 16 Checkpoint (Phase 2 → Phase 3)**
Same process - check progress, decide to continue or cut scope.

### **Hour 24 Checkpoint (Phase 3 → Phase 4)**
Same process - final check before submission phase.

---

## **Step 12: Taking Breaks**

### **Before Break:**
```bash
# Ask Claude Code:
"Update .plan/NOTES.md with current status and next steps"

# Claude will save:
- What's complete
- What's in progress
- What's next
- Any blockers

# Then you can close the terminal
```

### **After Break:**
```bash
# Go back to project
cd ~/stakecommit

# Start Claude Code
claude-code

# Resume
"Continue where we left off per .plan/ files"

# Claude Code:
# - Reads .plan/
# - Sees what's done
# - Continues next task
```

---

## **Step 13: If You Get Stuck**

### **Scenario 1: Don't Understand What Claude Code Did**

```bash
# Ask for explanation
"Explain what you just did in simple terms"

# Or check the code
"Show me the key files you created"
```

### **Scenario 2: Something Doesn't Work**

```bash
# Debug mode
"Something's not working with [feature]. Debug it step by step and show me what you find"

# Or skip and move on (2-hour rule)
"This is taking too long. Add to BLOCKERS.md and skip to next task"
```

### **Scenario 3: Behind Schedule**

```bash
# Check your time
"What hour are we at? Check against documentation/TASK_BREAKDOWN.md timeline"

# If behind by 2+ hours:
"Cut scope to minimum viable per documentation/TASK_BREAKDOWN.md Decision 4"
```

---

## **Step 14: Final Submission (Monday Morning)**

### **The Last Hour:**

```bash
# Verify everything
"Run through the FINAL CHECKLIST in documentation/TASK_BREAKDOWN.md"

# Claude Code checks:
✓ GitHub repo is public
✓ README complete
✓ Demo video uploaded
✓ All links work
✓ Deployed to Vercel
✓ Everything tested

# Then submit
"Help me fill out the hackathon submission form using documentation/UPDATED_HACKATHON_DESCRIPTIONS.md"
```

---

## **Quick Troubleshooting**

### **Issue: Claude Code Not Starting**

```bash
# Verify installation
which claude-code

# Reinstall if needed
npm install -g @anthropic-ai/claude-code

# Try again
claude-code
```

### **Issue: Skills Not Found**

```bash
# List installed skills
claude-code skill list

# Reinstall if missing
claude-code skill add planning-with-files
claude-code skill add claude-code-guide
```

### **Issue: Can't Find Planning Files**

```bash
# Check you're in right directory
pwd
# Should be: ~/learnstake-hackathon

# List files
ls -la .plan/
# Should show planning markdown files

# If .plan/ doesn't exist
# Claude Code hasn't created it yet
# Prompt: "Use planning-with-files to create a plan"
```

---

## **Success Checkpoints**

### **After Step 6 (Initial Prompt):**
✅ Claude Code responds with task breakdown  
✅ .plan/ directory created  
✅ You see Phase 1 subtasks listed

### **After Step 8 (Phase 1 Complete):**
✅ You can run `npm run dev`  
✅ UI loads on localhost:3000  
✅ Can submit text and get evaluation  
✅ Opik dashboard shows traces

### **After Phase 2:**
✅ Smart contract deployed to testnet  
✅ Wallet connects  
✅ Can stake ETH on testnet

### **After Phase 4:**
✅ Demo video recorded  
✅ README complete  
✅ Deployed to Vercel  
✅ **SUBMITTED to hackathon** ✅

---

## **Timeline At-a-Glance**

```
NOW    (Jan 26, 4:30 PM)  → Setup & start Phase 1
11 PM  (Hour 6.5)         → Phase 1 should be mostly done
1 AM   (Hour 8.5)         → Phase 1 complete, start Phase 2
9 AM   (Hour 16.5)        → Phase 2 complete, start Phase 3
5 PM   (Hour 24.5)        → Phase 3 complete, start Phase 4
11 PM  (Hour 30.5)        → Phase 4 complete
12 AM  (Hour 31.5)        → Final QA
11 AM  (Hour 42.5)        → Submit
12 PM  (DEADLINE)         → ✅ SUBMITTED
```

*Adjust based on breaks and actual progress*

---

## **The Most Important Things**

1. **Give Claude Code ALL context upfront** (CLAUDE.md + all planning docs)
2. **Use planning-with-files** (tracks progress, survives breaks)
3. **Check progress at Hour 8, 16, 24** (cut scope if behind)
4. **Test each phase before moving on** (don't build on broken foundation)
5. **Ship by Monday 12pm** (working beats perfect)

---

## **One Final Reminder**

**You have:**
- ✅ Complete technical spec
- ✅ Hour-by-hour task breakdown
- ✅ Copy-paste code examples
- ✅ Decision framework for when stuck
- ✅ Visual diagrams
- ✅ Blog post ready
- ✅ This simple guide

**You DON'T need:**
- ❌ More planning
- ❌ More thinking
- ❌ More optimization
- ❌ Perfect understanding

**NOW GO BUILD.** 🚀

---

## **Emergency Contacts**

**If totally stuck:**
1. Check CLAUDE_CODE_SETUP_GUIDE.md (troubleshooting section)
2. Check TASK_BREAKDOWN.md (decision framework)
3. Check .plan/BLOCKERS.md (what Claude Code flagged)
4. Ask Claude Code: "What would you do if you were stuck here?"

**Remember:** Ship working > ship perfect.

---

**GOOD LUCK, ALEKSA!** 💪

*You've got this. Every weekend should be a product. This is product #1.*

**LET'S GOOOOO!** 🔥
