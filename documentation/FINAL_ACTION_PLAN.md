# LearnStake Hackathon: Complete Action Plan

**Generated:** Sunday, January 26, 2026 - 4:30 PM  
**Deadline:** Monday, January 27, 2026 - 12:00 PM  
**Time Available:** ~36 hours of actual work

---

## **📦 Your Complete Package (15 Files)**

### **Core Build Documents**
1. ✅ LEARNSTAKE_BRIEF.md - Master specification
2. ✅ TASK_BREAKDOWN.md - Complete task list (give this to Claude Code)
3. ✅ OPIK_GUIDE.md - Technical reference
4. ✅ LEARNSTAKE_CHECKLIST.md - Hour-by-hour plan

### **L.E.A.R.N Integration**
5. ✅ LEARNSTAKE_LEARN_ADDON.md - Your learning path implementation
6. ✅ DECISION_LEARN_INTEGRATION.md - Decision framework
7. ✅ ALEKSA_LEARNING_PATH.md - Your 4-week guide

### **Pitches & Descriptions**
8. ✅ UPDATED_HACKATHON_DESCRIPTIONS.md - All pitch variations

### **Blog & Documentation**
9. ✅ BLOG_POST.md - Complete narrative (publish this!)
10. ✅ learnstake-diagrams.html - All visual diagrams (UPDATED with task tree)
11. ✅ learnstake-task-tree.mmd - Task decision tree (new!)
12. ✅ learnstake-build-flow.mmd - Detailed flow
13. ✅ learnstake-loop-simple.mmd - Simple loop

### **Claude Code Setup**
14. ✅ **CLAUDE_CODE_SETUP_GUIDE.md** - Complete setup & orchestration guide (NEW!)
15. ✅ learnstake-flow-demo.jsx - Interactive UI demo

---

## **🎨 Visualizations Ready**

### **Open This First:**
```bash
open learnstake-diagrams.html
```

**You'll see 4 diagrams:**

1. **BUILD LOOP** - Circular 6-phase flow
2. **48-HOUR BREAKDOWN** - Linear timeline
3. **DECISION POINTS** - Critical choices
4. **COMPLETE TASK FLOW** - Full task tree with checkpoints (NEW!)

**Action:** Screenshot each diagram for blog post

---

## **⚙️ Claude Code Setup (Do This Next)**

### **Installation (5 minutes)**

```bash
# 1. Create project directory
mkdir ~/learnstake-hackathon
cd ~/learnstake-hackathon

# 2. Install essential skills ONLY
claude-code skill add planning-with-files
claude-code skill add claude-code-guide

# DON'T install:
# ❌ superpowers (too general)
# ❌ claude-flow (overkill)
# ❌ agents (post-hackathon)
# ❌ claude-scientific-skills (not relevant)

# 3. Copy ALL planning documents
cp ~/Downloads/TASK_BREAKDOWN.md .
cp ~/Downloads/LEARNSTAKE_BRIEF.md .
cp ~/Downloads/OPIK_GUIDE.md .
cp ~/Downloads/LEARNSTAKE_LEARN_ADDON.md .
cp ~/Downloads/DECISION_LEARN_INTEGRATION.md .
cp ~/Downloads/ALEKSA_LEARNING_PATH.md .
cp ~/Downloads/UPDATED_HACKATHON_DESCRIPTIONS.md .
# Copy all 15 files

# 4. Start Claude Code
claude-code
```

### **Initial Prompt (Copy-Paste This)**

When Claude Code starts, paste this EXACTLY:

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
- Plus 8 other planning docs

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

---

## **🔄 Understanding Claude Code Orchestration**

### **What Happens When You Start**

**Step 1: Skills Load**
```
Claude Code loads:
✓ planning-with-files skill (tracks progress in .plan/ directory)
✓ claude-code-guide skill (teaches best practices)
```

**Step 2: Context Ingestion**
```
Claude Code reads:
✓ TASK_BREAKDOWN.md (your master task list)
✓ All other planning docs (context)
```

**Step 3: Plan Creation**
```
Claude Code creates:
.plan/
├── MAIN_PLAN.md          # Overall goals
├── PHASE_1_TASKS.md      # Current phase
├── COMPLETED.md          # What's done
└── BLOCKERS.md           # Issues
```

**Step 4: Task Breakdown**
```
Claude Code shows:
"I'll create a task for Phase 1 with 5 subtasks:
1. Project Setup (30min)
2. Claude API (1hr)
3. Opik Config (1.5hrs)
4. Test Dataset (1hr)
5. Submit UI (2hrs)

Execute? (y/n)"
```

**Step 5: Execution**
```
You type: y

Claude Code:
✓ Executes subtask 1
✓ Checks it off in .plan/PHASE_1_TASKS.md
✓ Moves to subtask 2
✓ Continues through all 5
✓ Reports completion
```

### **How Skills Help**

**planning-with-files:**
- Creates persistent task tracking
- Survives session disconnects
- Shows progress visually
- Lets you resume easily

**claude-code-guide:**
- Teaches you Claude Code commands
- Shows best practices
- Helps when you're stuck
- Reference for workflows

**What You DON'T Need:**
- Superpowers (too broad)
- Agent SDK orchestration (overkill)
- Scientific computing skills (irrelevant)
- Complex multi-agent systems (save for later)

---

## **📊 Task Flow with Decision Points**

```
START (Jan 26, 4:30 PM)
  ↓
Phase 1: Core Evaluation (8 hours)
  → 1.1 Setup → 1.2 Claude API → 1.3 Opik → 1.4 Dataset → 1.5 UI
  ↓
CHECKPOINT (Hour 8): On track?
  → Yes: Continue to Phase 2
  → Behind 2hrs+: CUT SCOPE
  ↓
Phase 2: Smart Contracts (8 hours)
  → 2.1 Contract → 2.2 Base → Multi-chain decision → 2.4 Wagmi → 2.5 Stake
  ↓
CHECKPOINT (Hour 16): On track?
  → Yes: Continue to Phase 3
  → Behind 2hrs+: CUT SCOPE
  ↓
Phase 3: Opik Showcase (8 hours)
  → 3.1 Dataset → 3.2 Baseline → 3.3 Optimizer → LEARN decision → 3.5 Dashboard
  ↓
CHECKPOINT (Hour 24): On track?
  → Yes: Full Phase 4
  → Behind: Minimal Phase 4
  ↓
Phase 4: Submission (12 hours)
  → 4.1 Video → 4.2 Docs → 4.3 Deploy → 4.4 QA → 4.5 Submit
  ↓
SUBMIT (Monday 12pm)
  ↓
SUCCESS! → Week 1 dogfooding (Feb 3)
```

---

## **✅ Success Metrics**

### **Minimum Viable (MUST SHIP)**
- ✓ Working evaluation (4 dimensions)
- ✓ Opik tracking
- ✓ Test dataset (20 examples)
- ✓ Smart contract (one chain minimum)
- ✓ Basic UI
- ✓ Demo video
- ✓ README
- ✓ Submitted before deadline

### **Competitive (TARGET)**
- ✓ All above
- ✓ Opik Agent Optimizer with improvement
- ✓ Both chains (Base + Arbitrum)
- ✓ Your learning path demo
- ✓ Polished UI
- ✓ Strong documentation

### **Winning (STRETCH)**
- ✓ All above
- ✓ Dramatic optimization results
- ✓ Beautiful Opik dashboard
- ✓ Farcaster Frame
- ✓ Professional video
- ✓ Comprehensive README with diagrams

---

## **🚨 If You Get Stuck**

### **Problem: Claude Code Not Understanding Tasks**

**Fix:**
```bash
# More explicit prompt
"Read TASK_BREAKDOWN.md line by line. Create a task for Phase 1 using planning-with-files. List all 5 subtasks with time estimates before executing."
```

### **Problem: Skills Not Working**

**Fix:**
```bash
# Verify installation
claude-code skill list

# Reinstall if needed
claude-code skill remove planning-with-files
claude-code skill add planning-with-files
```

### **Problem: Lost Context Between Sessions**

**Fix:**
```bash
# When resuming
"Read .plan/MAIN_PLAN.md and .plan/COMPLETED.md. Continue from next incomplete task."

# Or just
"Continue where we left off"
```

### **Problem: Behind Schedule**

**Fix:**
```bash
# At any checkpoint
"We're behind schedule. Per TASK_BREAKDOWN.md Decision 4, cut scope to minimum viable. Update .plan/ accordingly and skip to Phase 4."
```

---

## **📝 Workflow Examples**

### **Starting Phase 1 (Tonight)**

```bash
cd ~/learnstake-hackathon
claude-code

# Paste initial prompt from above
# Review the plan Claude creates
# Type: y
# Let it work through Phase 1
# Check progress in .plan/PHASE_1_TASKS.md
```

### **Taking a Break**

```bash
# Before break
You: "Update .plan/NOTES.md with current status and next steps"

# Claude Code saves state
# You close terminal

# After break
cd ~/learnstake-hackathon
claude-code

You: "Continue where we left off"

# Claude Code resumes exactly where you were
```

### **Switching Tasks**

```bash
# If stuck on Opik
You: "Add to BLOCKERS.md: Opik traces not appearing. Skip Task 1.3 for now, move to Task 1.4"

# Claude Code:
# - Logs the blocker
# - Skips to next task
# - You can debug later
```

---

## **🎯 Your Exact Next Steps**

### **Right Now (10 minutes):**

1. **Screenshot diagrams**
   ```bash
   open learnstake-diagrams.html
   # Screenshot all 4 diagrams
   # Save as PNG files
   ```

2. **Read Claude Code guide**
   ```bash
   # Skim CLAUDE_CODE_SETUP_GUIDE.md
   # Understand skills + tasks + planning
   # 5 minute read
   ```

3. **Optional: Publish blog**
   ```bash
   # Copy BLOG_POST.md
   # Add diagram screenshots
   # Publish on your blog/Medium
   # Tweet/share on Farcaster
   ```

### **Starting Build (30 minutes from now):**

1. **Setup**
   ```bash
   mkdir ~/learnstake-hackathon
   cd ~/learnstake-hackathon
   cp ~/Downloads/*.md .
   ```

2. **Install skills**
   ```bash
   claude-code skill add planning-with-files
   claude-code skill add claude-code-guide
   ```

3. **Start Claude Code**
   ```bash
   claude-code
   ```

4. **Paste initial prompt**
   ```
   [Copy from section above]
   ```

5. **Review plan and execute**
   ```
   Claude shows plan → You review → Type 'y' → Building starts
   ```

### **Tonight (8 hours):**

**Complete Phase 1:**
- Next.js setup ✓
- Claude API integration ✓
- Opik configuration ✓
- Test dataset ✓
- Submission UI ✓

**Go to sleep with Phase 1 done.**

### **Tomorrow Morning (8 hours):**

**Complete Phase 2:**
- Smart contracts ✓
- Deploy Base (+ Arbitrum if on track) ✓
- Wagmi integration ✓
- Stake flow ✓

### **Tomorrow Afternoon (8 hours):**

**Complete Phase 3:**
- Expand dataset ✓
- Baseline run ✓
- Agent Optimizer ✓
- LEARN path (if time) ✓
- Dashboard ✓

### **Tomorrow Evening (6 hours):**

**Complete Phase 4:**
- Demo video ✓
- README ✓
- Deploy ✓
- QA ✓
- **Submit by 12pm Monday** ✓

---

## **📚 Reference Quick Links**

### **Key Documents**
- **Master Task List:** TASK_BREAKDOWN.md (give to Claude Code)
- **Setup Guide:** CLAUDE_CODE_SETUP_GUIDE.md (read this for skills)
- **Technical Ref:** OPIK_GUIDE.md (copy-paste code)
- **Decisions:** DECISION_LEARN_INTEGRATION.md (what to do if stuck)

### **Diagrams**
- **All Visuals:** learnstake-diagrams.html (open in browser)
- **Task Tree:** learnstake-task-tree.mmd (decision flow)

### **Your Journey**
- **Learning Path:** ALEKSA_LEARNING_PATH.md (your 4-week guide)
- **Pitches:** UPDATED_HACKATHON_DESCRIPTIONS.md (all versions)

### **Blog**
- **Full Story:** BLOG_POST.md (publish this!)

---

## **🎉 The Complete Vision**

**This Weekend:**
Build LearnStake hackathon project

**Week 1 (Feb 3):**
Submit your first learning proof about knowledge graphs

**Week 2-4:**
Continue dogfooding, apply for grants

**Month 2:**
Base Builder Grant funded

**Month 3:**
Real users, real traction, real revenue

**This is the start of something real.**

---

## **Final Reminders**

✅ Use planning-with-files from the start  
✅ Give Claude Code all context upfront  
✅ Review plans before approving  
✅ Check progress at each checkpoint  
✅ Cut scope aggressively if behind  

❌ Don't install unnecessary skills  
❌ Don't micro-manage every line  
❌ Don't skip the planning phase  
❌ Don't forget to take breaks  
❌ Don't miss the deadline  

---

**YOU HAVE EVERYTHING YOU NEED.**

**NOW GO BUILD SOMETHING REAL.** 🚀

---

*Good luck, Aleksa. Ship it.* 💪
