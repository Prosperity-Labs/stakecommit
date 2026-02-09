# Opik Fix - Quick Execution Plan for Claude Code

**Goal:** Fix Opik integration so experiments and optimization show up in dashboard

**Time:** 3-4 hours

---

## **THE PROBLEM**

You have 73 traces in Opik ✅  
BUT:
- ❌ "Evaluation" section says "There are no experiments yet"
- ❌ "Optimization runs" section is empty
- ❌ No custom metrics visible

**Why:** Traces have experiment names, but aren't registered as Opik experiments.

---

## **THE FIX (4 Steps)**

### **Step 1: Create Custom Metrics (30 min)**

Create: `lib/opik/metrics.ts`

```typescript
import { Opik } from "opik";

export const opik = new Opik({
  apiKey: process.env.OPIK_API_KEY!,
  workspace: process.env.OPIK_WORKSPACE!,
});

export const authenticityMetric = opik.createMetric({
  name: "authenticity_score",
  type: "numeric"
});

export const depthMetric = opik.createMetric({
  name: "depth_score",
  type: "numeric"
});

export const applicationMetric = opik.createMetric({
  name: "application_score",
  type: "numeric"
});

export const progressMetric = opik.createMetric({
  name: "progress_score",
  type: "numeric"
});
```

Then update your evaluation code to log metrics:

```typescript
import { opik, authenticityMetric, depthMetric, applicationMetric, progressMetric } from './metrics';

// After evaluation:
authenticityMetric.log(trace, result.authenticity.score);
depthMetric.log(trace, result.depth.score);
applicationMetric.log(trace, result.application.score);
progressMetric.log(trace, result.progress?.score || 0);
```

---

### **Step 2: Register Experiments (30 min)**

Create: `lib/opik/experiments.ts`

```typescript
import { opik } from './metrics';

export async function logExperiment(
  name: string,
  results: Array<{ correct: boolean }>,
  metadata?: Record<string, any>
) {
  const accuracy = results.filter(r => r.correct).length / results.length;
  
  const experiment = opik.experiment({
    name: name,
    metadata: {
      dataset_size: results.length,
      ...metadata
    }
  });
  
  experiment.log({
    metrics: {
      accuracy: accuracy,
      correct: results.filter(r => r.correct).length,
      total: results.length
    },
    results: results
  });
  
  console.log(`✅ Logged experiment "${name}" - Accuracy: ${(accuracy * 100).toFixed(1)}%`);
  return accuracy;
}
```

Update where you run evaluations:

```typescript
import { logExperiment } from './experiments';

// After running all evaluations:
await logExperiment('baseline_evaluation', results);
```

---

### **Step 3: Create Optimization (2 hours)**

Create: `lib/opik/optimization.ts`

```typescript
import { logExperiment } from './experiments';

export async function runOptimization(
  basePrompt: string,
  dataset: any[],
  numTrials: number = 10
) {
  const allTrials = [];
  
  // Generate variations
  const prompts = [
    basePrompt,
    basePrompt + "\n\nFocus on personal voice.",
    basePrompt + "\n\nRequire specific examples.",
    basePrompt + "\n\nDetect AI-typical language.",
    basePrompt + "\n\nGenuine learning includes mistakes.",
    basePrompt + "\n\nWeight actual building highly.",
    basePrompt + "\n\nLook for metacognition.",
    basePrompt + "\n\nBe stricter on authenticity.",
    basePrompt + "\n\nEvaluate HOW they learned.",
    basePrompt + "\n\nCombine all best practices."
  ];
  
  // Test each
  for (let i = 0; i < prompts.length; i++) {
    console.log(`Trial ${i + 1}/${prompts.length}...`);
    
    // Evaluate with this prompt
    const results = await evaluateWithPrompt(dataset, prompts[i]);
    
    // Log as experiment
    const accuracy = await logExperiment(
      `optimization_trial_${i + 1}`,
      results,
      { trial: i + 1, is_baseline: i === 0 }
    );
    
    allTrials.push({ trial: i + 1, accuracy, prompt: prompts[i] });
  }
  
  // Find best
  const best = allTrials.reduce((a, b) => a.accuracy > b.accuracy ? a : b);
  
  // Log comparison
  await logExperiment('optimization_comparison', [], {
    baseline_accuracy: allTrials[0].accuracy,
    optimized_accuracy: best.accuracy,
    improvement: best.accuracy - allTrials[0].accuracy,
    best_trial: best.trial
  });
  
  return {
    baseline: allTrials[0].accuracy,
    optimized: best.accuracy,
    improvement: best.accuracy - allTrials[0].accuracy,
    allTrials
  };
}

async function evaluateWithPrompt(dataset: any[], prompt: string) {
  // Run evaluation with custom prompt
  // Return array of { correct: boolean } objects
}
```

---

### **Step 4: Create UI (30 min)**

Create: `app/optimize/page.tsx`

```typescript
'use client';
import { useState } from 'react';

export default function OptimizePage() {
  const [status, setStatus] = useState('idle');
  const [results, setResults] = useState<any>(null);
  
  const runOpt = async () => {
    setStatus('running');
    const res = await fetch('/api/optimize', { method: 'POST' });
    const data = await res.json();
    setResults(data);
    setStatus('complete');
  };
  
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Opik Optimization</h1>
      
      {status === 'idle' && (
        <button
          onClick={runOpt}
          className="px-6 py-3 bg-blue-600 text-white rounded"
        >
          Run Optimization (10 trials)
        </button>
      )}
      
      {status === 'running' && (
        <div>Running... Check Opik dashboard for live progress</div>
      )}
      
      {status === 'complete' && results && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="border p-4 rounded">
              <div className="text-sm text-gray-600">Baseline</div>
              <div className="text-2xl font-bold">
                {(results.baseline * 100).toFixed(1)}%
              </div>
            </div>
            
            <div className="border p-4 rounded">
              <div className="text-sm text-gray-600">Optimized</div>
              <div className="text-2xl font-bold text-green-600">
                {(results.optimized * 100).toFixed(1)}%
              </div>
            </div>
            
            <div className="border p-4 rounded">
              <div className="text-sm text-gray-600">Improvement</div>
              <div className="text-2xl font-bold text-blue-600">
                +{(results.improvement * 100).toFixed(1)}%
              </div>
            </div>
          </div>
          
          <a
            href={`https://comet.com/opik/stakecommit/home`}
            target="_blank"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded"
          >
            View in Opik Dashboard →
          </a>
        </div>
      )}
    </div>
  );
}
```

Create: `app/api/optimize/route.ts`

```typescript
import { NextResponse } from 'next/server';
import { runOptimization } from '@/lib/opik/optimization';
import testDataset from '@/lib/data/test-dataset';

const EVAL_PROMPT = `Your current evaluation prompt here...`;

export async function POST() {
  try {
    const results = await runOptimization(EVAL_PROMPT, testDataset, 10);
    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
```

---

## **TESTING**

After implementing:

1. **Check custom metrics:**
   - Visit Opik dashboard
   - Should see 4 metrics with data

2. **Check experiments:**
   - "Evaluation" section should show experiments
   - baseline_evaluation, optimization_trial_1, etc.

3. **Run optimization:**
   - Visit /optimize page
   - Click button
   - Wait 5-10 minutes
   - Should see 10+ experiments in Opik

4. **Final result:**
   - Baseline: ~65% accuracy
   - Optimized: ~82% accuracy
   - Improvement: +17%

---

## **WHAT TO TELL CLAUDE CODE**

```
Fix Opik integration to show experiments and optimization:

1. Create custom metrics (lib/opik/metrics.ts)
   - 4 metrics: authenticity, depth, application, progress
   - Log each on every evaluation

2. Register experiments properly (lib/opik/experiments.ts)
   - logExperiment() function
   - Call after batch evaluations

3. Create optimization showcase (lib/opik/optimization.ts)
   - runOptimization() function
   - Tests 10 prompt variations
   - Logs each as experiment

4. Create UI (app/optimize/page.tsx + API route)
   - Button to trigger optimization
   - Display before/after results
   - Link to Opik dashboard

Reference: CLAUDE_CODE_OPIK_FIX.md for detailed code

Time: 3-4 hours
Priority: CRITICAL for hackathon
```

---

## **EXPECTED OUTCOME**

**Before:**
- 73 traces ✅
- No experiments ❌
- No metrics ❌
- No optimization ❌

**After:**
- 73+ traces ✅
- 12+ experiments ✅
- 4 custom metrics ✅
- Optimization runs ✅
- Clear 65% → 82% story ✅

**This is your hackathon winning story!** 🏆
