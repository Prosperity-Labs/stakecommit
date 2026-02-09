# Opik Integration - Visual Problem/Solution

**What the screenshots show vs what we need**

---

## **CURRENT STATE (What You Have)**

```
┌─────────────────────────────────────────────────────────────┐
│ Opik Dashboard - StakeCommit Project                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Observability                                               │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Project: stakecommit                                    │ │
│ │ Last updated: 01/26/26 03:46 AM                        │ │
│ │ Trace count: 73                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Evaluation                                                  │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Experiment | Dataset | Item count | Feedback scores     │ │
│ │ ─────────────────────────────────────────────────────── │ │
│ │                                                         │ │
│ │      There are no experiments yet                       │ │  ← PROBLEM!
│ │                                                         │ │
│ │      [Create new experiment]                            │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Optimization runs                                           │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Optimization | Dataset | Optimizer | Best score | ...  │ │
│ │ ─────────────────────────────────────────────────────── │ │
│ │                                                         │ │
│ │      (empty)                                            │ │  ← PROBLEM!
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

Traces view:
┌─────────────────────────────────────────────────────────────┐
│ ID        | Name                  | Input      | Output     │
├─────────────────────────────────────────────────────────────┤
│ 019bf7... | optimization_trial_2  | proofText  | {auth: 85} │
│ 019bf7... | optimization_trial_1  | proofText  | {auth: 92} │
│ 019bf7... | baseline_evaluation   | proofText  | {auth: 88} │
│ 019bf7... | baseline_evaluation   | proofText  | {auth: 92} │
│ ...       | ...                   | ...        | ...        │
└─────────────────────────────────────────────────────────────┘

✅ Traces exist (73 total)
✅ Have experiment names
❌ But not registered as experiments
❌ No aggregated metrics
❌ No optimization tracking
```

---

## **WHAT'S WRONG**

### **Problem 1: Traces ≠ Experiments**

```
Current code does this:
┌──────────────────────────────────────────┐
│ opik.trace({                             │
│   name: "baseline_evaluation",  ← Just a name
│   input: { proofText },                  │
│   output: { scores }                     │
│ })                                       │
└──────────────────────────────────────────┘
         ↓
    Creates trace with name
    (Not an experiment!)

Opik thinks:
"This is just a trace called 'baseline_evaluation'"
NOT
"This is an experiment with aggregated metrics"
```

### **Problem 2: Metrics Buried in Output**

```
Current output structure:
{
  authenticity: { score: 85, reasoning: "..." },
  depth: { score: 88, reasoning: "..." },
  application: { score: 90, reasoning: "..." },
  progress: { score: 0, reasoning: "..." }
}

Opik sees: Just JSON output
Opik doesn't see: Separate metrics for charting/analysis
```

### **Problem 3: No Optimization Tracking**

```
You're running trials manually
Each gets logged as trace
But Opik has no way to:
- Group them together
- Track improvement
- Show best result
- Calculate statistics
```

---

## **TARGET STATE (What We Need)**

```
┌─────────────────────────────────────────────────────────────┐
│ Opik Dashboard - StakeCommit Project                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Observability                                               │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Project: stakecommit                                    │ │
│ │ Trace count: 200+                                       │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Custom Metrics                                    ← NEW!   │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ authenticity_score    Avg: 73.2  Min: 20  Max: 98     │ │
│ │ depth_score          Avg: 78.4  Min: 35  Max: 95     │ │
│ │ application_score    Avg: 67.1  Min: 20  Max: 95     │ │
│ │ progress_score       Avg: 62.3  Min: 0   Max: 96     │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Evaluation                                        ← FIXED! │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Experiment               | Items | Accuracy | Created   │ │
│ │ ─────────────────────────────────────────────────────── │ │
│ │ baseline_evaluation      | 20    | 65.0%    | 01/26 ... │ │
│ │ optimization_trial_1     | 20    | 68.0%    | 01/26 ... │ │
│ │ optimization_trial_2     | 20    | 72.0%    | 01/26 ... │ │
│ │ optimization_trial_3     | 20    | 78.0%    | 01/26 ... │ │
│ │ ...                      | ...   | ...      | ...       │ │
│ │ optimization_trial_10    | 20    | 82.0%    | 01/26 ... │ │
│ │ optimization_comparison  | -     | -        | 01/26 ... │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Optimization runs                                 ← FIXED! │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Optimization    | Dataset | Trials | Best    | Status  │ │
│ │ ─────────────────────────────────────────────────────── │ │
│ │ prompt_opt_v1   | test_20 | 10     | 82.0%   | Complete│ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

✅ Experiments properly registered
✅ Aggregated metrics visible
✅ Optimization tracked
✅ Clear before/after story
```

---

## **THE FIXES (Visual Flow)**

### **Fix 1: Create Custom Metrics**

```
Before:
┌──────────────────┐
│ Trace            │
│ output: {        │
│   auth: 85,      │
│   depth: 88      │
│ }                │
└──────────────────┘
        ↓
  Opik sees: JSON blob

After:
┌──────────────────┐        ┌──────────────────┐
│ Trace            │        │ Custom Metrics   │
│ output: {        │───────→│ auth_score: 85   │
│   auth: 85,      │        │ depth_score: 88  │
│   depth: 88      │        │ app_score: 90    │
│ }                │        │ prog_score: 0    │
└──────────────────┘        └──────────────────┘
        ↓                           ↓
  Opik sees: JSON         Opik sees: 4 metrics
                          with stats & charts
```

### **Fix 2: Register Experiments**

```
Before:
┌────────────────────────────────┐
│ 20 traces                      │
│ each named "baseline_eval"     │
└────────────────────────────────┘
        ↓
  Opik: "20 individual traces"

After:
┌────────────────────────────────┐
│ 20 traces                      │
│ each named "baseline_eval"     │
└────────────────────────────────┘
        ↓
┌────────────────────────────────┐
│ opik.experiment({              │
│   name: "baseline_evaluation", │
│   metrics: { accuracy: 0.65 }  │
│ })                             │
└────────────────────────────────┘
        ↓
  Opik: "Experiment with 20 items, 65% accuracy"
        Shows in Evaluation section!
```

### **Fix 3: Track Optimization**

```
Before:
Trial 1 → trace
Trial 2 → trace
Trial 3 → trace
...
No connection between them

After:
Trial 1 → trace + experiment (68%)
Trial 2 → trace + experiment (72%)
Trial 3 → trace + experiment (78%)
...
Trial 10 → trace + experiment (82%)
        ↓
┌────────────────────────────────┐
│ Optimization Summary:          │
│ Baseline: 65%                  │
│ Best: 82%                      │
│ Improvement: +17%              │
│ Trials: 10                     │
└────────────────────────────────┘
        ↓
  Shows in "Optimization runs"!
```

---

## **CODE FLOW (Simplified)**

### **Current (Wrong):**

```
for each example:
  ┌─────────────────┐
  │ evaluate()      │
  │   ↓             │
  │ opik.trace({    │
  │   name: "..."   │ ← Just logs trace
  │ })              │
  └─────────────────┘
```

### **Fixed (Right):**

```
Step 1: Setup
┌────────────────────────────┐
│ Create 4 custom metrics    │
└────────────────────────────┘

Step 2: Evaluate
results = []
for each example:
  ┌─────────────────────────┐
  │ trace = opik.trace({})  │
  │ log 4 metrics to trace  │ ← Log metrics
  │ save result             │
  └─────────────────────────┘

Step 3: Register Experiment
┌─────────────────────────────┐
│ opik.experiment({           │
│   name: "baseline",         │
│   metrics: {                │ ← Register as experiment
│     accuracy: 0.65          │
│   }                         │
│ })                          │
└─────────────────────────────┘
```

---

## **DEMO STORY (Before/After)**

### **Current Demo:**

```
Judge: "What did you build?"
You: "AI evaluation with Opik logging"
Judge: "Show me Opik"
You: [Shows 73 traces]
Judge: "So... you logged API calls?"
You: "Yes, and some have experiment names"
Judge: "But no experiments show up?"
You: "Um... yeah"
Judge: "Next!"

Result: ❌ Not impressive
```

### **Fixed Demo:**

```
Judge: "What did you build?"
You: "AI evaluation with systematic quality improvement"
Judge: "How?"
You: "We tested baseline: 65% accurate"
      [Shows baseline_evaluation experiment]
      
      "Then ran 10 optimization trials"
      [Shows 10 experiments with improving accuracy]
      
      "Best result: 82% accurate"
      [Shows optimization_comparison experiment]
      
      "17 point improvement, fully automated"
      [Shows metrics charts]
      
Judge: "Whoa. This is production-quality thinking!"

Result: ✅ Hackathon winner!
```

---

## **TIME TO FIX**

```
Custom Metrics:    30 min   ⭐⭐⭐
Register Experiments: 30 min   ⭐⭐⭐
Optimization:      2 hours  ⭐⭐⭐
UI Page:           30 min   ⭐⭐
────────────────────────────────
Total:             3.5-4 hours
```

**This is your priority!** Everything else can wait.

---

## **SUMMARY**

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  CURRENT: Traces with no structure              │
│  NEEDED: Experiments with metrics               │
│                                                 │
│  CURRENT: Manual trial logging                  │
│  NEEDED: Optimization tracking                  │
│                                                 │
│  CURRENT: No story for judges                   │
│  NEEDED: Clear 65% → 82% improvement            │
│                                                 │
│  FIX: 4 hours of focused work                   │
│  RESULT: Hackathon winner                       │
│                                                 │
└─────────────────────────────────────────────────┘
```

**You're 80% there - just need to structure it properly!** 🎯
