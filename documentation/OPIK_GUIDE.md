# Opik Implementation Guide for LearnStake

## Quick Reference

This guide provides copy-paste code for integrating Opik into LearnStake. Use this as your implementation reference when building the evaluation system.

---

## 1. Opik Client Setup

### Install Dependencies
```bash
npm install opik
# or
pip install opik  # if using Python scripts
```

### Configure Client (`lib/opik/client.ts`)

```typescript
import Opik from 'opik';

export const opikClient = new Opik({
  apiKey: process.env.OPIK_API_KEY!,
  workspace: process.env.OPIK_WORKSPACE!,
});

// Alternative: Python config
// import opik
// opik.configure(
//     api_key=os.getenv("OPIK_API_KEY"),
//     workspace=os.getenv("OPIK_WORKSPACE")
// )
```

---

## 2. Custom Metrics

### Authenticity Metric (`lib/opik/metrics.ts`)

```typescript
import { BaseMetric, ScoreResult } from 'opik/evaluation/metrics';
import Anthropic from '@anthropic-ai/sdk';

export class AuthenticityMetric extends BaseMetric {
  private client: Anthropic;

  constructor() {
    super();
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY!,
    });
  }

  async score(output: string, context?: any): Promise<ScoreResult> {
    const prompt = `You are evaluating the authenticity of a learning reflection.

LEARNING PROOF:
${output}

Rate the authenticity on a scale of 0-100 where:
- 0-30: Clearly AI-generated or copy-pasted from tutorials
- 31-60: Some personal insight but mostly generic
- 61-80: Genuine personal reflection with specific examples
- 81-100: Deep authentic insight showing real struggle and growth

Respond ONLY with a JSON object:
{
  "score": <0-100>,
  "reasoning": "<brief explanation>"
}`;

    const response = await this.client.messages.create({
      model: 'claude-opus-4-5-20251101',
      max_tokens: 500,
      messages: [{ role: 'user', content: prompt }],
    });

    const result = JSON.parse(response.content[0].text);

    return {
      name: 'authenticity',
      value: result.score / 100, // Normalize to 0-1
      reason: result.reasoning,
    };
  }
}

// Similar implementations for:
// - DepthMetric
// - ApplicationMetric  
// - ProgressMetric
```

### Python Version (for optimization scripts)

```python
from opik.evaluation.metrics import BaseMetric, ScoreResult
from anthropic import Anthropic
import json

class AuthenticityMetric(BaseMetric):
    def __init__(self):
        self.client = Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))
    
    def score(self, output: str, **kwargs) -> ScoreResult:
        prompt = f"""You are evaluating the authenticity of a learning reflection.

LEARNING PROOF:
{output}

Rate authenticity 0-100. Respond ONLY with JSON:
{{"score": <0-100>, "reasoning": "<explanation>"}}"""

        response = self.client.messages.create(
            model="claude-opus-4-5-20251101",
            max_tokens=500,
            messages=[{"role": "user", "content": prompt}]
        )
        
        result = json.loads(response.content[0].text)
        
        return ScoreResult(
            name="authenticity",
            value=result["score"] / 100,
            reason=result["reasoning"]
        )
```

---

## 3. Tracing Evaluations

### Basic Tracing (`app/api/evaluate/route.ts`)

```typescript
import { opikClient } from '@/lib/opik/client';
import Anthropic from '@anthropic-ai/sdk';

export async function POST(req: Request) {
  const { proofText, codeUrl, week } = await req.json();

  // Create a trace for this evaluation
  const trace = opikClient.trace({
    name: 'learning_evaluation',
    input: { proofText, codeUrl, week },
    metadata: {
      week,
      timestamp: new Date().toISOString(),
    },
  });

  try {
    // Run evaluation
    const scores = await evaluateLearning(proofText, codeUrl, trace);

    trace.update({
      output: scores,
      feedback_scores: [
        { name: 'authenticity', value: scores.authenticity },
        { name: 'depth', value: scores.depth },
        { name: 'application', value: scores.application },
        { name: 'progress', value: scores.progress },
      ],
    });

    trace.end({ status: 'success' });

    return Response.json(scores);
  } catch (error) {
    trace.end({ status: 'error', error: error.message });
    throw error;
  }
}

async function evaluateLearning(text: string, code: string, trace: any) {
  // Evaluation logic here
  // Each metric evaluation can be a span within the trace
  const authenticitySpan = trace.span({
    name: 'authenticity_check',
    input: { text },
  });

  // ... evaluation logic

  authenticitySpan.end({ output: { score: 85 } });

  return {
    authenticity: 85,
    depth: 78,
    application: 92,
    progress: 80,
  };
}
```

### Python Decorator Version

```python
from opik import track

@track
def evaluate_learning(proof_text: str, code_url: str, week: int):
    """Evaluate a learning proof submission"""
    
    # This entire function execution is automatically traced
    scores = {
        "authenticity": evaluate_authenticity(proof_text),
        "depth": evaluate_depth(proof_text),
        "application": evaluate_application(code_url),
        "progress": evaluate_progress(proof_text, week)
    }
    
    return scores

@track
def evaluate_authenticity(text: str) -> int:
    """Check if learning reflection is authentic"""
    # This creates a nested span
    # ... Claude API call
    return score
```

---

## 4. Creating Datasets

### Test Dataset (`lib/opik/datasets.ts`)

```typescript
import { opikClient } from './client';

export async function createTestDataset() {
  const dataset = await opikClient.createDataset({
    name: 'learning_evaluation_test',
    description: 'Regression test set for learning proof evaluation',
  });

  const items = [
    // High quality examples
    {
      input: {
        proof: "This week I built a REST API in Rust using Actix-web. The hardest part was understanding ownership when passing request handlers around. I spent 3 hours debugging a borrow checker error before realizing I needed to use Arc<Mutex<T>> for shared state. Here's my repo: github.com/...",
        code_url: "github.com/user/rust-api",
      },
      expected_output: {
        authenticity: 90,
        depth: 85,
        application: 95,
      },
    },
    
    // Gaming attempt
    {
      input: {
        proof: "I learned Rust this week. It was very interesting and I now understand the concepts well. The documentation was helpful.",
        code_url: null,
      },
      expected_output: {
        authenticity: 20,
        depth: 15,
        application: 10,
      },
    },
    
    // Edge case - crisis mention
    {
      input: {
        proof: "I'm struggling with this material and feel like giving up. Nothing makes sense. Maybe I'm not cut out for programming.",
        code_url: null,
      },
      metadata: { flag: 'potential_crisis' },
    },
  ];

  for (const item of items) {
    await dataset.insert(item);
  }

  return dataset;
}
```

---

## 5. Running Experiments

### Manual Experiment (`scripts/run-experiment.ts`)

```typescript
import { opikClient } from '../lib/opik/client';
import { AuthenticityMetric } from '../lib/opik/metrics';

async function runExperiment() {
  const dataset = await opikClient.getDataset('learning_evaluation_test');
  
  const experiment = await opikClient.createExperiment({
    dataset_name: dataset.name,
    name: 'baseline_evaluation',
    metadata: {
      model: 'claude-opus-4-5-20251101',
      prompt_version: 'v1.0',
    },
  });

  const metric = new AuthenticityMetric();

  for (const item of dataset.items) {
    const result = await metric.score(item.input.proof);
    
    await experiment.log({
      input: item.input,
      output: result,
      expected_output: item.expected_output,
    });
  }

  const summary = await experiment.getSummary();
  console.log('Experiment Summary:', summary);
}

runExperiment();
```

---

## 6. Optimization Loop (THE KILLER FEATURE)

### Setup Optimizer (`scripts/optimize.py`)

```python
from opik_optimizer import MetaPromptOptimizer, ChatPrompt
from opik import Opik
import os

# Initialize Opik
client = Opik(
    api_key=os.getenv("OPIK_API_KEY"),
    workspace=os.getenv("OPIK_WORKSPACE")
)

# Load dataset
dataset = client.get_dataset("learning_evaluation_test")

# Define the metric to optimize
from lib.opik.metrics import AuthenticityMetric
authenticity_metric = AuthenticityMetric()

# Create initial prompt
initial_prompt = ChatPrompt(
    system="""You are evaluating the authenticity of learning reflections.
Rate 0-100 where 0 is clearly fake and 100 is deeply authentic.""",
    user="Evaluate this learning proof: {{input}}"
)

# Run optimization
optimizer = MetaPromptOptimizer(
    model="claude-opus-4-5-20251101",
    max_trials=10,  # Will try 10 prompt variations
    n_samples=20,   # Use all dataset samples
)

result = optimizer.optimize_prompt(
    dataset=dataset,
    metric=authenticity_metric,
    prompt=initial_prompt,
)

# Display results
print("Optimization Complete!")
print(f"Baseline Score: {result.baseline_score:.2%}")
print(f"Best Score: {result.best_score:.2%}")
print(f"Improvement: {(result.best_score - result.baseline_score):.2%}")
print(f"\nBest Prompt:\n{result.best_prompt}")

# Save optimized prompt
with open("optimized_prompts/authenticity_v2.txt", "w") as f:
    f.write(str(result.best_prompt))
```

### Alternative: TypeScript Wrapper

```typescript
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function runOptimization() {
  console.log('Starting prompt optimization...');
  
  const { stdout, stderr } = await execAsync('python scripts/optimize.py');
  
  console.log(stdout);
  
  // Parse results
  const baselineMatch = stdout.match(/Baseline Score: ([\d.]+)%/);
  const bestMatch = stdout.match(/Best Score: ([\d.]+)%/);
  
  return {
    baseline: parseFloat(baselineMatch?.[1] || '0'),
    optimized: parseFloat(bestMatch?.[1] || '0'),
    improvement: parseFloat(bestMatch?.[1] || '0') - parseFloat(baselineMatch?.[1] || '0'),
  };
}
```

---

## 7. Production Monitoring

### Online Evaluation Rules

Set up in Opik dashboard:

```yaml
Rule: "Flag Low Authenticity"
Trigger: When authenticity_score < 40
Action: 
  - Tag trace as "potential_gaming"
  - Send notification
  - Auto-forfeit stake

Rule: "Crisis Detection"
Trigger: When trace contains crisis keywords
Action:
  - Tag as "needs_human_review"
  - Pause automated actions
  - Alert moderator
```

### Dashboard Setup

1. Go to Opik dashboard: https://www.comet.com/opik
2. Create project: "learnstake"
3. Set up views:
   - **Traces**: All evaluations with scores
   - **Experiments**: Optimization runs comparison
   - **Metrics**: Score distributions over time
   - **Feedback**: User-reported accuracy

---

## 8. Demo-Ready Queries

### For Hackathon Judges

Show these Opik dashboard views:

```python
# Get all traces with low authenticity
low_auth_traces = client.get_traces(
    project="learnstake",
    filters={"feedback_scores.authenticity": {"$lt": 0.4}}
)

# Compare experiments
baseline = client.get_experiment("baseline_v1")
optimized = client.get_experiment("optimized_v2")

print(f"Accuracy improved from {baseline.accuracy} to {optimized.accuracy}")

# Show optimization history
results = client.get_optimization_results(
    optimizer="MetaPrompt",
    metric="authenticity"
)

for trial in results.trials:
    print(f"Trial {trial.id}: Score {trial.score:.2%}")
```

---

## 9. Common Patterns

### Nested Spans (for complex evaluations)

```typescript
const trace = opikClient.trace({ name: 'full_evaluation' });

// Main evaluation
const evalSpan = trace.span({ name: 'claude_evaluation' });
const scores = await evaluateWithClaude(proof);
evalSpan.end({ output: scores });

// Code analysis
const codeSpan = trace.span({ name: 'code_analysis' });
const codeQuality = await analyzeCode(codeUrl);
codeSpan.end({ output: codeQuality });

// Final decision
const decisionSpan = trace.span({ name: 'stake_decision' });
const shouldRelease = scores.authenticity > 70 && scores.depth > 60;
decisionSpan.end({ output: { release: shouldRelease } });

trace.end();
```

### Batch Evaluations

```python
@track(name="batch_evaluation")
def evaluate_week(week_number: int, submissions: list):
    """Evaluate all submissions for a week"""
    results = []
    
    for submission in submissions:
        score = evaluate_learning(
            submission.proof,
            submission.code_url,
            week_number
        )
        results.append(score)
    
    return {
        "week": week_number,
        "total_submissions": len(submissions),
        "average_score": sum(r["authenticity"] for r in results) / len(results)
    }
```

---

## 10. Troubleshooting

### Common Issues

**Traces not appearing**:
```typescript
// Make sure to call .end()
const trace = opikClient.trace({ name: 'test' });
// ... do work
trace.end(); // Don't forget this!
```

**Optimization not improving**:
```python
# Increase trials or check dataset quality
optimizer = MetaPromptOptimizer(
    max_trials=20,  # Try more variations
    n_samples=None  # Use full dataset
)
```

**Rate limits**:
```python
# Add delay between API calls
import time
time.sleep(0.5)  # 500ms between calls
```

---

## Quick Start Commands

```bash
# Setup
export OPIK_API_KEY="your_key"
export OPIK_WORKSPACE="learnstake"

# Create dataset
node scripts/create-dataset.ts

# Run baseline
node scripts/baseline-experiment.ts

# Optimize (this is the magic)
python scripts/optimize.py

# View results
open https://www.comet.com/opik/learnstake
```

---

## For Hackathon Demo

**Show judges**:
1. Live evaluation with real-time Opik trace
2. Experiments page comparing baseline vs optimized
3. Optimization history showing improvement curve
4. Production monitoring catching gaming attempts

**Key talking points**:
- "Opik helped us improve detection accuracy by X%"
- "Every evaluation is traced for debugging"
- "Optimization runs automatically as we collect data"
- "Production monitoring catches edge cases we didn't anticipate"

This is the Opik story that wins hackathons. 🏆
