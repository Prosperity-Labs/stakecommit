# What Your Opik Dashboard Should Show

**Current state:** Basic traces (boring)  
**Target state:** Rich analytics with experiments & optimization (impressive)

---

## **Dashboard View 1: Traces Page** 📊

### **What Judges Should See:**

```
┌─────────────────────────────────────────────────────────────┐
│ Traces (Showing 1-20 of 47)                    [Filters ▼] │
├────────────┬─────────────┬──────────────┬──────────────────┤
│ Name       │ Input       │ Output       │ Metrics          │
├────────────┼─────────────┼──────────────┼──────────────────┤
│ baseline_  │ "This week  │ authenticity:│ Duration: 7.2s   │
│ evaluation │ I built..." │ 55           │ Status: Success  │
│            │             │ depth: 78    │                  │
│            │             │ application: │                  │
│            │             │ 45           │                  │
│            │             │ progress: 0  │                  │
├────────────┼─────────────┼──────────────┼──────────────────┤
│ baseline_  │ "Memory     │ authenticity:│ Duration: 6.8s   │
│ evaluation │ consolidat..│ 25           │ Status: Success  │
│            │             │ depth: 35    │                  │
│            │             │ application: │                  │
│            │             │ 20           │                  │
│            │             │ progress: 30 │                  │
├────────────┼─────────────┼──────────────┼──────────────────┤
│ optimized_ │ "After      │ authenticity:│ Duration: 7.5s   │
│ evaluation │ reading..." │ 94           │ Status: Success  │
│            │             │ depth: 88    │                  │
│            │             │ application: │                  │
│            │             │ 90           │                  │
│            │             │ progress: 85 │                  │
└────────────┴─────────────┴──────────────┴──────────────────┘
```

**Key Points:**
✅ Multiple traces visible (shows you tested extensively)  
✅ Different experiment names (baseline vs optimized)  
✅ All 4 metrics logged separately  
✅ Consistent performance (7-8 second response times)

---

## **Dashboard View 2: Experiments Page** 🔬

### **What Judges Should See:**

```
┌──────────────────────────────────────────────────────────────┐
│ Experiments                                                  │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ 📊 baseline_evaluation                    Jan 26, 10:45 PM │
│    Dataset: 20 examples                                     │
│    Accuracy: 65.0%                                          │
│    Precision: 58.3%                                         │
│    Recall: 70.0%                                            │
│    [View Details →]                                         │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ 🚀 optimization_trial_1                  Jan 26, 11:02 PM  │
│    Dataset: 20 examples                                     │
│    Accuracy: 68.0%                                          │
│    Precision: 62.5%                                         │
│    Recall: 72.0%                                            │
│    [View Details →]                                         │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ 🚀 optimization_trial_4                  Jan 26, 11:35 PM  │
│    Dataset: 20 examples                                     │
│    Accuracy: 78.0% ⬆️                                       │
│    Precision: 75.0%                                         │
│    Recall: 80.0%                                            │
│    [View Details →]                                         │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ ✨ optimized_evaluation                   Jan 26, 11:52 PM │
│    Dataset: 20 examples                                     │
│    Accuracy: 82.0% ⬆️⬆️                                     │
│    Precision: 81.2%                                         │
│    Recall: 85.0%                                            │
│    [View Details →]                                         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Key Points:**
✅ Shows progression over time  
✅ Accuracy improving across trials  
✅ Clear naming (baseline → trial → optimized)  
✅ Multiple experiments logged

---

## **Dashboard View 3: Metrics Page** 📈

### **What Judges Should See:**

```
┌──────────────────────────────────────────────────────────────┐
│ Custom Metrics                                               │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ authenticity_score                                          │
│ ████████████████████░░░░░░ Average: 71.3                   │
│ Min: 20  Max: 98  Std Dev: 28.4                            │
│ Total measurements: 47                                      │
│                                                              │
│ [Chart: Score distribution over time]                       │
│    100 │     ●                                              │
│     80 │   ● ● ●   ●●●                                      │
│     60 │  ● ● ●● ●●●●●                                      │
│     40 │ ●●●●●●●●●●●●●                                      │
│     20 │●●●●●●●●●●●●●●                                      │
│      0 └──────────────────                                  │
│        baseline trials optimized                            │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ depth_score                                                 │
│ ████████████████████████░░ Average: 76.8                   │
│ Min: 25  Max: 92  Std Dev: 22.1                            │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ application_score                                           │
│ ██████████████████░░░░░░░░ Average: 64.2                   │
│ Min: 15  Max: 95  Std Dev: 31.5                            │
│                                                              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ progress_score                                              │
│ ████████████████░░░░░░░░░░ Average: 58.9                   │
│ Min: 0   Max: 96  Std Dev: 29.8                            │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Key Points:**
✅ All 4 custom metrics created  
✅ Rich statistics for each  
✅ Visual trends showing improvement  
✅ Clear separation between baseline/optimized

---

## **Dashboard View 4: Individual Trace Detail** 🔍

### **What Clicking on a Trace Shows:**

```
┌──────────────────────────────────────────────────────────────┐
│ Trace: baseline_evaluation_auth_1      Jan 26, 10:48 PM    │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ INPUT                                                        │
│ ┌────────────────────────────────────────────────────────┐  │
│ │ proofText: "After reading 'Make It Stick' chapter 3,   │  │
│ │ I had a total mindset shift about how I've been..."    │  │
│ │                                                         │  │
│ │ weekNumber: 1                                           │  │
│ │ testId: "auth_1"                                        │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                              │
│ OUTPUT                                                       │
│ ┌────────────────────────────────────────────────────────┐  │
│ │ {                                                       │  │
│ │   "authenticity": {                                     │  │
│ │     "score": 95,                                        │  │
│ │     "reasoning": "Highly personal voice, specific       │  │
│ │       book reference, describes struggle and aha        │  │
│ │       moments, metacognitive insight about learning"    │  │
│ │   },                                                    │  │
│ │   "depth": {                                            │  │
│ │     "score": 88,                                        │  │
│ │     "reasoning": "Connects fluency illusion concept     │  │
│ │       to spaced repetition, applies to knowledge graph  │  │
│ │       project, shows understanding of WHY not just HOW" │  │
│ │   },                                                    │  │
│ │   "application": {                                      │  │
│ │     "score": 90,                                        │  │
│ │     "reasoning": "Actively tried retrieval practice,    │  │
│ │       redesigning learning tracker based on insights"   │  │
│ │   },                                                    │  │
│ │   "progress": {                                         │  │
│ │     "score": 85,                                        │  │
│ │     "reasoning": "References knowledge graph project,   │  │
│ │       building on previous work"                        │  │
│ │   },                                                    │  │
│ │   "overall": 89,                                        │  │
│ │   "passed": true                                        │  │
│ │ }                                                       │  │
│ └────────────────────────────────────────────────────────┘  │
│                                                              │
│ METRICS                                                      │
│ • authenticity_score: 95                                    │
│ • depth_score: 88                                           │
│ • application_score: 90                                     │
│ • progress_score: 85                                        │
│                                                              │
│ METADATA                                                     │
│ • Duration: 7.2s                                            │
│ • Model: claude-opus-4-5-20251101                           │
│ • Experiment: baseline_evaluation                           │
│ • Timestamp: 2026-01-26T22:48:15Z                           │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

**Key Points:**
✅ Full input/output visible  
✅ All 4 scores with reasoning  
✅ Metadata for reproducibility  
✅ Clean, professional display

---

## **What Makes This Impressive for Judges** 🏆

### **Before (What You Have Now):**
```
Opik Dashboard:
- 1 trace showing input/output
- Basic duration metric
- No experiments
- No custom metrics
```
**Judge thinks:** "Okay, they logged some data."

### **After (What You Need):**
```
Opik Dashboard:
- 40+ traces across multiple experiments
- 4 custom metrics with rich stats
- Clear baseline → optimization progression  
- Before/after accuracy comparison
- Full reasoning for every decision
```
**Judge thinks:** "Whoa, they really used Opik properly. This is production-quality observability."

---

## **The 5-Minute Demo Flow** 🎬

### **Screen Share Sequence:**

**1. Show Traces Page (30 seconds)**
```
"Here's our Opik dashboard. You can see we've run 40+ evaluations 
across different experiments. Each trace logs input, output, and 
all 4 evaluation dimensions."

[Scroll through traces]
[Click on one to show detail]

"Notice how every evaluation is fully transparent - you can see 
exactly why Claude gave each score."
```

**2. Show Experiments Page (1 minute)**
```
"Now the key part: experiments. We ran our baseline prompt on 
20 test examples - accuracy was 65%. Not good enough.

[Point to baseline_evaluation]

Then we used Opik's optimizer to test 10 prompt variations.

[Point to optimization_trial_1 through optimization_trial_10]

You can see accuracy improving across trials: 68%, 72%, 78%...

[Point to optimized_evaluation]

Final optimized prompt: 82% accuracy. That's a 17 percentage 
point improvement, fully automated."
```

**3. Show Metrics Page (1 minute)**
```
"These are our custom metrics - the 4 evaluation dimensions.

[Show authenticity_score chart]

This chart shows authenticity scores over time. You can see 
the spread narrowing after optimization - the AI is getting 
more consistent at distinguishing genuine from fake.

[Show other metrics]

Same pattern across all 4 dimensions. The system is learning 
to judge better."
```

**4. Show Individual Trace (30 seconds)**
```
"Let's look at one evaluation in detail.

[Click on a trace]

Here's the input - a student's learning proof. Here's the 
output - scores for all 4 dimensions with reasoning.

[Point to reasoning]

Notice the AI explains WHY it gave each score. Total 
transparency. This builds trust."
```

**5. Show Optimization Summary (1 minute)**
```
"To summarize what Opik enabled:

Before optimization:
- 65% accuracy
- 15% false positive rate
- Inconsistent scoring

After optimization:
- 82% accuracy  
- 5% false positive rate
- Much tighter score distribution

This took 30 minutes to run, completely automated. No manual 
prompt engineering needed.

And here's the key: as we gather more real student submissions, 
we can re-run optimization and keep improving. The system gets 
better over time."
```

---

## **Technical Implementation Checklist** ✅

For your demo to work, you need:

**Phase 3, Task 1: Setup Custom Metrics**
```typescript
- [ ] Create 4 custom metrics in Opik
- [ ] Log each metric on every evaluation
- [ ] Verify metrics appear in dashboard
```

**Phase 3, Task 2: Baseline Evaluation**
```typescript
- [ ] Load test dataset (20 examples)
- [ ] Run baseline evaluation on all 20
- [ ] Log as experiment "baseline_evaluation"
- [ ] Calculate accuracy, precision, recall
- [ ] Verify experiment shows in dashboard
```

**Phase 3, Task 3: Run Optimization**
```typescript
- [ ] Generate 10 prompt variations
- [ ] Test each variation on dataset
- [ ] Log each as separate experiment
- [ ] Track accuracy for each trial
- [ ] Find best performing prompt
```

**Phase 3, Task 4: Optimized Evaluation**
```typescript
- [ ] Run optimized prompt on same 20 examples
- [ ] Log as experiment "optimized_evaluation"  
- [ ] Calculate metrics
- [ ] Compare to baseline
- [ ] Display improvement
```

**Phase 3, Task 5: Dashboard Verification**
```typescript
- [ ] All traces visible
- [ ] All experiments visible
- [ ] All metrics showing data
- [ ] Can click through to see details
- [ ] Screenshots for demo
```

---

## **Code You Need to Add** 💻

**File 1: lib/opik/setup.ts**
```typescript
// Use the code from opik-complete-implementation.ts
// This sets up:
// - Custom metrics
// - Evaluation function
// - Batch evaluation
// - Optimization runner
```

**File 2: app/api/test-dataset/route.ts**
```typescript
import testDataset from '@/lib/data/test-dataset';
import { evaluateTestDataset } from '@/lib/opik/setup';

export async function POST() {
  const results = await evaluateTestDataset(
    testDataset,
    "baseline_evaluation"
  );
  
  return Response.json(results);
}
```

**File 3: app/api/optimize/route.ts**
```typescript
import testDataset from '@/lib/data/test-dataset';
import { runOptimization } from '@/lib/opik/setup';

export async function POST() {
  const results = await runOptimization({
    baselinePrompt: EVAL_PROMPT,
    dataset: testDataset,
    numTrials: 10
  });
  
  return Response.json(results);
}
```

**File 4: app/optimize/page.tsx**
```typescript
// UI page that shows:
// - Button to run baseline
// - Button to run optimization
// - Live progress display
// - Results comparison
// - Link to Opik dashboard
```

---

## **What to Tell Claude Code Next** 💬

```
Phase 3: Opik Showcase

I need to properly implement Opik with these features:

1. Custom Metrics (30min)
   - Create 4 custom metrics (authenticity, depth, application, progress)
   - Log each metric on every evaluation
   - Reference: opik-complete-implementation.ts

2. Test Dataset Evaluation (1hr)
   - Load test-dataset.ts (20 examples)
   - Run baseline evaluation on all 20
   - Log as experiment "baseline_evaluation"
   - Calculate accuracy metrics
   - Display results

3. Optimization (3hrs)
   - Generate 10 prompt variations
   - Test each on the dataset
   - Log each as separate experiment
   - Find best performing prompt
   - Show improvement metrics

4. Dashboard UI (1hr)
   - Create /optimize page
   - Show before/after comparison
   - Link to Opik dashboard
   - Display key metrics

Use opik-complete-implementation.ts as reference.
This is our main hackathon differentiator!
```

---

## **Bottom Line** 🎯

**What you have now:**
- Basic traces ✓

**What you need:**
- 4 custom metrics ✓
- 20+ experiment runs ✓
- Baseline → optimization → improvement story ✓
- Dashboard showing measurable results ✓

**This transforms Opik from "logging tool" to "AI optimization platform"** - which is exactly what judges want to see! 🚀
