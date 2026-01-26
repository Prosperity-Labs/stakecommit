# Claude Code: Skills, Plugins & Orchestration Complete Guide

**For LearnStake Hackathon Build**

---

## **Understanding Claude Code Architecture**

### **What Is Claude Code?**

Claude Code is an **agentic coding assistant** that runs in your terminal and can:
- Read/write files in your project
- Execute bash commands
- Use specialized "skills" (like plugins)
- Break down tasks into subtasks
- Track progress across sessions
- Orchestrate complex multi-step workflows

**Think of it as:** A senior developer pair programming with you, but with perfect memory and specialized knowledge domains.

---

## **Skills System Explained**

### **What Are Skills?**

Skills are **specialized knowledge modules** that extend Claude Code's capabilities. Each skill is essentially:

```
skill/
├── SKILL.md           # The "brain" - instructions for Claude
├── tools/             # Optional: executable scripts
├── examples/          # Optional: reference implementations
└── README.md          # Documentation for humans
```

**When Claude Code reads a SKILL.md file:**
- It gains domain-specific knowledge
- It learns best practices for that domain
- It follows proven patterns
- It avoids common mistakes

**Example:**
```markdown
# Without docx skill:
Claude: "I'll create a Word document by... um... maybe I can write XML?"

# With docx skill:
Claude: "I'll use python-docx library per the SKILL.md patterns:
1. Create Document()
2. Add styled paragraphs
3. Handle tables correctly
4. Export with proper formatting"
```

---

## **Essential Skills for LearnStake**

### **Skill 1: planning-with-files** (CRITICAL)

**What it does:**
- Creates `.plan/` directory in your project
- Tracks tasks in persistent markdown files
- Maintains context across sessions
- Shows progress visually

**Why you need it:**
Your hackathon will span 24-36 hours. You'll take breaks. Claude Code sessions might disconnect. This skill ensures **nothing is lost**.

**How it works:**
```bash
# After installing skill
You: "Build LearnStake using planning-with-files"

Claude Code creates:
.plan/
├── MAIN_PLAN.md          # Overall project goals
├── PHASE_1_TASKS.md      # Current phase breakdown
├── COMPLETED.md          # What's done
├── BLOCKERS.md           # Issues to resolve
└── NOTES.md              # Random observations

# As Claude Code works:
- Checks off completed tasks
- Updates blockers
- Adds notes about decisions
- You can read these files anytime
```

**Install:**
```bash
claude-code skill add planning-with-files
```

**Usage in your project:**
```bash
You: "Read TASK_BREAKDOWN.md and create a planning-with-files plan for all 4 phases"

Claude Code will:
1. Read your task breakdown
2. Create .plan/ directory
3. Generate files for each phase
4. Track progress as it works
```

### **Skill 2: claude-code-guide** (RECOMMENDED)

**What it does:**
- Teaches you Claude Code itself
- Shows all available commands
- Explains workflows
- Shares best practices

**Why you need it:**
You're learning Claude Code WHILE building LearnStake. This skill is like having the manual always available.

**How it works:**
```bash
# After installing
claude-code skill read claude-code-guide

# You'll learn:
- /task command for creating tasks
- /file command for file operations
- /search for finding things
- Best practices for prompting
- How to use multiple skills together
```

**Install:**
```bash
claude-code skill add claude-code-guide
```

**Usage:**
```bash
# When you forget a command
You: "Check claude-code-guide - how do I create a task?"

# When you're stuck
You: "Per claude-code-guide best practices, what's the right way to handle this?"
```

### **Skill 3: claude-mem** (OPTIONAL BUT HELPFUL)

**What it does:**
- Automatically captures everything Claude does
- Compresses conversations with AI
- Injects relevant context in future sessions

**Why it might help:**
Long hackathon → lots of context → easy to lose track. This skill maintains continuity.

**How it works:**
```bash
# Runs in background
# Automatically creates .claude-mem/ directory
# Compresses old conversations
# When you start new session:
"Continue where we left off"
# Automatically loads relevant context
```

**Install:**
```bash
claude-code skill add claude-mem
```

**Warning:** Adds overhead. Only use if sessions are frequently breaking.

---

## **Skills You DON'T Need (For Hackathon)**

### ❌ **Superpowers** (obra)
- Too general
- Designed for broad agentic workflows
- You have specific tasks - don't need this

### ❌ **claude-flow** (ruvnet)
- Production multi-agent orchestration
- Overkill for 48-hour hackathon
- Adds complexity without benefit

### ❌ **claude-scientific-skills** (K-Dense-AI)
- 140 scientific computing skills
- Not relevant to web app + smart contracts
- Skip entirely

### ⚠️ **agents** (wshobson)
- Interesting for post-hackathon
- Multi-agent orchestration patterns
- Save for Week 2+ enhancements

---

## **Claude Code Task System**

### **What Are Tasks?**

Tasks let you give Claude Code a **high-level goal** and it:
1. Breaks it into subtasks
2. Shows you the plan
3. Executes step-by-step
4. Tracks completion

**Example:**
```bash
# Old way (manual)
You: "Create Next.js project"
You: "Install dependencies"
You: "Setup Tailwind"
You: "Configure TypeScript"
# ... lots of back and forth

# New way (task)
You: "/task Setup Next.js project with all dependencies"

Claude Code:
"I'll break this into 4 subtasks:
1. npx create-next-app
2. Install additional packages
3. Configure Tailwind
4. Verify TypeScript

Execute? (y/n)"

You: "y"

# Claude does all 4, reports progress
```

### **How to Create Tasks**

**Method 1: /task Command**
```bash
claude-code> /task Build Phase 1 evaluation system
```

**Method 2: Natural Language**
```bash
You: "Create a task for building the Opik integration"

Claude Code: "I'll create a task called 'Opik Integration' with these subtasks: ..."
```

**Method 3: From Your Planning Docs**
```bash
You: "Read TASK_BREAKDOWN.md and create tasks for Phase 1"

Claude Code: "I'll create a task with 5 subtasks matching your breakdown..."
```

---

## **Optimal Setup for LearnStake**

### **Step-by-Step Installation**

```bash
# 1. Install Claude Code (if not already)
npm install -g @anthropic-ai/claude-code

# 2. Navigate to project directory
mkdir ~/learnstake-hackathon
cd ~/learnstake-hackathon

# 3. Install essential skills
claude-code skill add planning-with-files
claude-code skill add claude-code-guide

# 4. Optional: Install claude-mem (if sessions might break)
claude-code skill add claude-mem

# 5. Copy all your planning documents
cp ~/Downloads/TASK_BREAKDOWN.md .
cp ~/Downloads/LEARNSTAKE_BRIEF.md .
cp ~/Downloads/OPIK_GUIDE.md .
# ... etc for all 12 files

# 6. Start Claude Code
claude-code
```

### **Initial Setup Prompt**

Once Claude Code starts, give this exact prompt:

```
I'm building LearnStake for the Anthropic/Opik hackathon due Monday Jan 27 at 12pm.

CONTEXT FILES IN THIS DIRECTORY:
- TASK_BREAKDOWN.md (complete task list - READ THIS FIRST)
- LEARNSTAKE_BRIEF.md (project spec)
- OPIK_GUIDE.md (technical reference)
- LEARNSTAKE_LEARN_ADDON.md (LEARN path integration)
- DECISION_LEARN_INTEGRATION.md (decision framework)
- ALEKSA_LEARNING_PATH.md (my 4-week dogfooding plan)
- UPDATED_HACKATHON_DESCRIPTIONS.md (pitch variations)
- Plus 5 other planning docs

INSTRUCTIONS:
1. Read TASK_BREAKDOWN.md completely
2. Use planning-with-files skill to create project plan
3. Create a task for Phase 1: Core Evaluation (Hours 0-8)
4. Show me the subtask breakdown
5. Wait for my approval before executing

BUILD DECISIONS:
- NO Agent SDK (use direct Claude API calls)
- YES to LEARN path (Option B - 2hr mini demo)
- YES to multi-chain IF Phase 1-2 go smoothly
- Focus: Opik integration must be perfect

PHILOSOPHY:
- Ship working > ship perfect
- 2-hour rule: if stuck, workaround and move on
- Cut scope aggressively if behind schedule
- Minimum viable: Core eval + Opik + one chain

Ready to begin Phase 1?
```

### **What Happens Next**

```bash
Claude Code:
✓ Reading TASK_BREAKDOWN.md...
✓ Creating .plan/ directory...
✓ Setting up planning-with-files...

PHASE 1 PLAN CREATED: .plan/PHASE_1.md

TASK: Core Evaluation System
SUBTASKS:
1. Project Setup (30min)
   - Create Next.js 14 project
   - Install all dependencies
   - Verify TypeScript + Tailwind

2. Claude API Integration (1hr)
   - Setup Anthropic SDK
   - Create evaluator.ts
   - Implement 4-dimension scoring
   
3. Opik Configuration (1.5hrs)
   - Install Opik client
   - Create custom metrics
   - Add trace decorator
   
4. Test Dataset (1hr)
   - Create 20 examples
   - Label accurately
   - Define expected scores
   
5. Submission UI (2hrs)
   - Build form component
   - Create API route
   - Display results

TOTAL: 6 hours (buffer: 2hrs)

Execute all subtasks? (y/n)
```

You type: `y`

Claude Code starts working through each subtask.

---

## **Orchestration Patterns**

### **Pattern 1: Sequential Tasks** (Your Hackathon)

```bash
# Phase by phase
Task 1: Phase 1 (Core Evaluation) → Complete
Task 2: Phase 2 (Smart Contracts) → Complete
Task 3: Phase 3 (Opik Showcase) → Complete
Task 4: Phase 4 (Submission) → Complete

# Each task blocks until complete
# Clear checkpoints
# Easy to track progress
```

**Best for:** Hackathons, clear dependencies, solo work

### **Pattern 2: Parallel Tasks** (Post-Hackathon)

```bash
# Terminal 1
claude-code
Task: Build frontend features

# Terminal 2
claude-code
Task: Optimize smart contracts

# Both read from shared .plan/
# Coordinate through planning-with-files
```

**Best for:** Teams, independent workstreams

### **Pattern 3: Iterative Refinement**

```bash
# Build minimum viable
Task 1: Core eval (basic version)

# Test and improve
Task 2: Add error handling
Task 3: Improve UI
Task 4: Optimize prompts

# Each builds on previous
```

**Best for:** Uncertain requirements, exploration

---

## **Skills + Tasks + Planning: The Trinity**

### **How They Work Together**

```bash
# Planning-with-files (State)
.plan/
├── MAIN_PLAN.md          # What we're building
├── CURRENT_TASK.md       # What we're doing now
└── COMPLETED.md          # What we've done

# Skills (Knowledge)
- claude-code-guide: How to use Claude Code
- planning-with-files: How to track progress
- (Your domain skills as needed)

# Tasks (Execution)
Task: "Build Phase 1"
├── Subtask 1: Setup
├── Subtask 2: Claude API
├── Subtask 3: Opik
└── Subtask 4: UI

# The Flow:
1. You create a task
2. Claude uses skills to know HOW to do it
3. Planning-with-files tracks WHAT was done
4. You resume later - context is preserved
```

### **Example: Your Phase 1**

```bash
# Session Start
You: "Build Phase 1 using planning-with-files"

# Claude Code:
1. Reads planning-with-files SKILL.md
   - Learns to create .plan/ directory
   - Learns to track tasks in markdown
   
2. Reads TASK_BREAKDOWN.md
   - Sees Phase 1 has 5 tasks
   - Understands success criteria
   
3. Creates .plan/PHASE_1.md
   - [ ] Task 1.1: Project Setup
   - [ ] Task 1.2: Claude API
   - [ ] Task 1.3: Opik Config
   - [ ] Task 1.4: Test Dataset
   - [ ] Task 1.5: UI
   
4. Executes Task 1.1
   - Runs npx create-next-app
   - Installs dependencies
   - Checks off in .plan/PHASE_1.md
   
5. Executes Task 1.2
   - Creates lib/ai/evaluator.ts
   - Implements scoring
   - Checks off
   
# ... continues through all 5 tasks

6. Phase 1 complete
   - Updates .plan/MAIN_PLAN.md
   - Creates .plan/PHASE_2.md for next session
   
# You take a break
# 6 hours later, you resume

You: "Continue from Phase 2"

# Claude Code:
1. Reads .plan/MAIN_PLAN.md
   - Sees Phase 1 is done
   - Knows to start Phase 2
   
2. Reads .plan/PHASE_2.md
   - Sees 5 smart contract tasks
   - Picks up exactly where you left off
```

---

## **Common Workflows**

### **Workflow 1: Starting Fresh**

```bash
cd ~/learnstake-hackathon
claude-code

# First prompt
"Read all .md files in current directory and create a comprehensive plan using planning-with-files"

# Claude sets up everything
# You review the plan
# You approve execution
```

### **Workflow 2: Resuming After Break**

```bash
cd ~/learnstake-hackathon
claude-code

# Resume prompt
"Continue where we left off. Check .plan/ for current status."

# Claude reads .plan/ files
# Sees what's done
# Continues next task
```

### **Workflow 3: Stuck on a Subtask**

```bash
# You're stuck on Opik integration

"Add to BLOCKERS.md: Opik traces not appearing in dashboard. Skip for now and move to next task. We'll debug later."

# Claude:
- Logs blocker
- Skips that subtask
- Moves to next
- You can come back later
```

### **Workflow 4: Changing Direction**

```bash
# You decide to skip Arbitrum deployment

"Update PHASE_2.md: Skip Task 2.3 (Arbitrum deploy). Just do Base. Reason: Behind schedule."

# Claude:
- Updates plan
- Skips that task
- Adjusts timeline
- Continues
```

---

## **Advanced: Custom Skills**

### **Creating Your Own Skill (Post-Hackathon)**

If you want LearnStake-specific knowledge:

```bash
# Create skill directory
mkdir -p .claude-code/skills/learnstake
cd .claude-code/skills/learnstake

# Create SKILL.md
cat > SKILL.md << 'EOF'
# LearnStake Development Skill

## Evaluation Patterns

When implementing evaluation:
1. Always use 4 dimensions (authenticity, depth, application, progress)
2. Scores must be 0-100
3. Include reasoning for each score
4. Log to Opik with full context

## Example Implementation
[Your proven patterns here]
EOF

# Use it
claude-code skill add ./learnstake
```

Now Claude Code knows LearnStake-specific patterns.

---

## **Troubleshooting**

### **Issue: Claude Code Not Using Skills**

```bash
# Make sure you explicitly tell it to use skills
❌ "Build the evaluation system"
✓ "Build the evaluation system using planning-with-files to track progress"
```

### **Issue: Tasks Not Persisting**

```bash
# Make sure planning-with-files is active
# Check for .plan/ directory
ls -la .plan/

# If missing, reinstall skill
claude-code skill remove planning-with-files
claude-code skill add planning-with-files
```

### **Issue: Context Lost Between Sessions**

```bash
# Use planning-with-files OR claude-mem
# They both solve this problem

# Quick fix: manually save state
You: "Before I take a break, update .plan/NOTES.md with current status"
```

---

## **Your Exact Commands (Copy-Paste Ready)**

### **Setup (Do Once)**

```bash
# Create directory
mkdir ~/learnstake-hackathon
cd ~/learnstake-hackathon

# Install skills
claude-code skill add planning-with-files
claude-code skill add claude-code-guide

# Copy planning docs
cp ~/Downloads/*.md .

# Start
claude-code
```

### **Initial Prompt (Copy-Paste When Claude Code Starts)**

```
Building LearnStake for Anthropic/Opik hackathon (due Monday 12pm).

Read TASK_BREAKDOWN.md first, then use planning-with-files to create a project plan.

Create a task for Phase 1 (Core Evaluation, Hours 0-8) with all 5 subtasks from the breakdown.

Show me the plan before executing. Build Option B for LEARN integration (2hr mini demo). Focus on perfect Opik integration.
```

### **Resume Prompt (After Breaks)**

```
Continue LearnStake build. Check .plan/ for current status and proceed with next incomplete phase.
```

### **If Behind Schedule**

```
We're behind schedule. Per TASK_BREAKDOWN.md Decision 4, cut scope to Minimum Viable: Core eval + Opik + one chain only. Update .plan/ accordingly.
```

---

## **Quick Reference Card**

### **Essential Commands**

```bash
# Create task
/task [description]

# View files
/file read [path]

# Execute bash
/exec [command]

# Search code
/search [term]

# Add skill
claude-code skill add [skill-name]

# Read skill
claude-code skill read [skill-name]
```

### **Best Practices**

1. ✅ Front-load all context files
2. ✅ Use planning-with-files from start
3. ✅ Create clear tasks with success criteria
4. ✅ Review plans before approving execution
5. ✅ Take breaks - skills preserve state

6. ❌ Don't micro-manage every line
7. ❌ Don't skip planning phase
8. ❌ Don't install unnecessary skills
9. ❌ Don't give vague tasks

---

## **The Bottom Line**

**For Your Hackathon:**

**Install:**
- planning-with-files (MUST HAVE)
- claude-code-guide (RECOMMENDED)
- claude-mem (OPTIONAL)

**Skip:**
- Everything else

**Workflow:**
1. Start Claude Code in project directory
2. Give initial prompt with all context
3. Let it create plan with planning-with-files
4. Review and approve execution
5. Take breaks as needed - state is preserved
6. Resume with "continue where we left off"

**That's it.** Simple orchestration, powerful results.

---

**NOW GO SET IT UP AND START BUILDING!** 🚀
